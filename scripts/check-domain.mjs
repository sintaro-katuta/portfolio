import { Resolver } from "node:dns/promises";
import { readFile } from "node:fs/promises";

const zone = "sintaro-katuta.com";
const config = JSON.parse(
	await readFile(new URL("../wrangler.jsonc", import.meta.url)),
);
const host = config.routes[0].pattern;
const resolver = new Resolver({ timeout: 4200, tries: 2 });

async function query(name, type) {
	try {
		return await resolver.resolve(name, type);
	} catch (error) {
		if (error.code === "ENODATA") return [];
		if (name !== zone && error.code === "ENOTFOUND") return [];
		// Some macOS environments cannot talk to the configured DNS server.
		// Request public DNS records over HTTPS without modifying system settings.
		const url = new URL("https://1.1.1.1/dns-query");
		url.searchParams.set("name", name);
		url.searchParams.set("type", type);
		const response = await fetch(url, {
			headers: { Accept: "application/dns-json" },
			signal: AbortSignal.timeout(7000),
		});
		if (!response.ok) throw new Error(`Cloudflare DNS HTTP ${response.status}`);
		const { Status, Answer } = await response.json();
		if (Status === 3 && name !== zone) return [];
		if (Status !== 0) throw new Error(`DNS error ${Status}`);
		return (Answer ?? []).map((r) => r.data.replace(/\.$/, ""));
	}
}

try {
	const [ns, a, aaaa, cname] = await Promise.all([
		query(zone, "NS"),
		query(host, "A"),
		query(host, "AAAA"),
		query(host, "CNAME"),
	]);
	console.log({ zone, ns, host, a, aaaa, cname });
	if (
		ns.length < 2 ||
		!ns.every((name) => name.endsWith(".ns.cloudflare.com"))
	) {
		throw new Error("Cloudflareのネームサーバーを確認できません。");
	}
	if (a.length || aaaa.length || cname.length) {
		throw new Error(
			"Web用のDNSレコードが存在します。既存サイトの利用状況を確認してください。",
		);
	}
	console.log(
		"公開DNSにWeb用レコードは見つかりませんでした。Cloudflareのゾーン、既存のWorkerとルートも確認してください。",
	);
} catch (error) {
	console.error("確認を停止しました。", error.message, error.cause?.code ?? "");
	process.exitCode = 1;
}
