# 素材と制作記録

川辺の風景4点と作品カバー5点は組み込みの画像生成機能（ImageGen）で作成した。掲載用にWebPへ変換している。カバーは各作品の内容を表すイラスト。

- [月影機関のカバー](../../../public/images/works/tsukikage.webp) は [silverball-chronicles](https://github.com/sintaro-katuta/silverball-chronicles) のゲーム内素材 `moon-castle-v1.png` を使用。
- [FlowGridのマーク](../../../public/images/works/flowgrid.svg) は [FlowGrid](https://github.com/sintaro-katuta/FlowGrid) のSVG。方眼はCSSで描画。
- [本人のアイコン](../../../assets/images/avatar.jpg) は2026年12月24日に確認した [GitHub](https://github.com/sintaro-katuta) と [Qiita](https://qiita.com/sintaro-katuta) 共通の公開画像。460×460の元データをそのまま [ProfileAvatar.vue](../../../components/ProfileAvatar.vue) で表示する。タブ用の [favicon.ico](../../../public/favicon.ico) は16・32・48px、ホーム画面用の [icon.png](../../../public/icon.png) は180pxで同じ絵を書き出した。
- [SNS共有用画像](../../../public/images/portfolio.jpg) は、トップと共通の背景・書体を使い、1200×630ピクセルでブラウザーから書き出した。
- [Plus Jakarta Sans](../../../public/fonts/plus-jakarta-sans.ttf) は [Google Fonts](https://github.com/google/fonts/tree/main/ofl/plusjakartasans) から取得し、[SIL Open Font License](../../../public/fonts/OFL.txt) を同梱。

## 2026年12月25日　トップの人物と作品アイコン

組み込みのImageGenで、既存の昼夜の風景4点をそれぞれ編集した。茶色の髪、丸眼鏡、白い服をプロフィール画像に合わせて、川辺でパソコンを開く姿を描いた。背景は [public/images/scene](../../../public/images/scene) にWebPで保存した。SNS共有用画像も新しい昼景から書き出した。次の4件が今回の編集時の指示で、各画像の節には初回生成時の指示を残している。

<details>
<summary>public/images/scene/osaka-day.webp</summary>

```text
Edit the FIRST image only. This is the real ultra-wide 3:1 banner for a personal portfolio. Image 2 is the owner's avatar, for character design reference only. Keep the exact original full panorama in one image, the exact framing, same left 55% of empty pale blue sky for webpage text, bright blue sky at upper right, Japanese city skyline along bottom edge, tiny tower, train and bridge, tree, sparkling river, grass and flowers, laptop, white sneakers, navy backpack, white kitten. Preserve the existing exquisite Japanese video-game pixel art style, crisp hard square pixels with limited-color clusters, same scale, colors and lighting, absolutely no text or graphics added. Change ONLY the young adult developer in the lower right to unmistakably depict the person in the avatar. He is sitting on the bank in precisely the same location and scale, looking down at his laptop keyboard, now in a clear side profile facing LEFT, visible soft cheek and eye behind very clearly defined black ROUND wire-rimmed glasses with a round lens and side temple. Give him the same smooth warm light chestnut brown center-parted hair in two rounded curtains with the central wisp like the avatar, a round friendly face, calm expression, plain off-white long-sleeve crewneck shirt without hood, navy trousers. Keep one person. His head should read clearly in the small landscape but be naturally proportional for the seated pixel-art adult, no pasted portrait, do NOT face fully away, glasses have to be clearly visible. Keep natural hands on an open laptop on his lap, without changing the pose or scene. Maintain the wide canvas, no zoom, no crop, no lettering, no watermark, no border.
```

</details>

<details>
<summary>public/images/scene/osaka-night.webp</summary>

```text
Edit only the FIRST image, a super-wide 3:1 night banner. Make the guy working on a laptop match the same person in the SECOND picture exactly, in the same pose, size, gaze and position. Picture 3 is the character reference. The entire first image remains a full-bleed NIGHT scene, same charming 16-bit pixel-art rendering. Keep the deep indigo empty sky occupying the full left half of the night scene. Keep the first image's crescent moon, clouds, foreground tree and leaves, grass, fireflies, tower, city lights, white cat, backpack and laptop. Replace ONLY the black-haired hoodie wearer with the seated developer from the day scene in image 2, turned in exactly the same visible LEFT SIDE PROFILE looking toward his open laptop, center parted warm light chestnut brown curtain hair, very prominent black wire rim round glasses with a visible side temple, cream-white crew-neck long sleeve shirt (NO hood), navy pants, white shoes, hands typing. Use the same face and rounded brown hairstyle, don't turn his back to us or turn towards the camera. Match the second image's geometry so the two fit on top of each other. Nighttime blue rim lighting from the moon and soft aqua light from the laptop screen on his face and hands, gentle warm cheeks and subtle highlights, brown hair and glasses must remain legible against the night. Preserve sharp, clean hard-edged pixels in all parts of the original scene. NO UI, no letters, no watermark, no border. Exact original extreme panoramic 3:1 canvas.
```

</details>

<details>
<summary>public/images/scene/osaka-mobile-day.webp</summary>

```text
Edit the FIRST image for a vertically framed mobile website version. Keep the exact first image's frame, original 900 x 1000 aspect ratio, content, arrangement, proportions, sunny summer Japanese pixel art style, colors and lighting with all subjects in the BOTTOM third, keeping the top 53 percent completely empty flat light blue sky for the page's overlay text. Change ONLY the person typing on their open laptop to the exact same character as image 2 (a wider illustration for the same page). Picture 3 is the original character avatar. Draw the new young adult developer seated in the same place in the first picture, natural side profile facing LEFT, tilted down slightly looking at his laptop, hands typing, a prominent pair of distinctive ROUND black wire glasses clearly visible, warm chestnut center parted rounded curtain hair, calm soft round face, plain white crewneck long sleeve shirt not a hoodie, navy pants, white sneakers. Keep his head at around x=75% of width, y=71% of height, small scale. Keep backpack, white cat, tower, miniature train, river and grass exactly where they were in picture 1. Render in the same pixel art as the original image and preserve the layout and ALL the blank sky above! Do not zoom, no additional elements, no texts, no lettering, no watermark or border.
```

</details>

<details>
<summary>public/images/scene/osaka-mobile-night.webp</summary>

```text
Edit the FIRST image for a portrait mobile website. Keep its exact portrait framing 9:10, the first image's midnight blue night sky (top 50% deliberately blank for web page text), bright stars and crescent moon at upper right. Preserve distant warm lights, glowing tower, grass, white kitten, river, bridge, train and backpack, colors and original detailed 16-bit Japanese game pixel art style. Change only the laptop user to the same person from pictures 2, 3 and 4. Picture 2 is this exact scene's daytime version; picture 3 is the NIGHT reference for the new developer's hairstyle, face, pose and clothes; picture 4 is the original avatar. Match the look and size of the developer of picture 2, his face in SIDE PROFILE towards the LEFT, concentrating calmly on his open laptop, both hands typing, round black-framed glasses with clearly visible round lens, warm chestnut brown center-parted curtains, simple off-white crew-neck long sleeve shirt with cool moonlight highlights, NO hood, navy pants and white sneakers. Scale should stay the same with his head at about 75% of width, 70% of height. Match the nighttime light in picture 3, soft mint glow on the face from laptop screen, subtle warm rim on the rounded brown hair. Pixel art, no zoom or crop, NO UI, no letters, no text, no borders.
```

</details>

### 作品アイコンの出典

[アイコンの一覧](../../../public/images/icons)を[作品情報](../../../data/works.ts)から参照する。SVGは原寸のまま、ラスター画像は表示用に縮小してWebPに変換した。

| 作品 | 公開リポジトリ内の素材 |
| --- | --- |
| ながら放送 | `nagara-broadcast/public/favicon.svg` |
| MyTimes | `MyTimes/public/icon.svg` |
| Tsuzuri | `Tsuzuri/app/icon.png` |
| トレーニングノート | `training-note/front/training-note/public/icon512_maskable.png` |
| Foop | `GY_project/public/images/apple-touch-icon.png` |
| Pulse | `pulse/front/pulse/public/pulseIcon.png` |
| Time Extension | `time-extension/images/icon128.png` |
| ガチャクリエイター | `SIC_GATYA/static/img/gachagacha.png` |
| FlowGrid | `FlowGrid/front/static/FlowGrid.svg` |
| 月影機関・わたわた・Somio | 本サイトの[作品カバー](../../../public/images/works)をアイコン枠に合わせて表示 |
| OVERTIME・anasis・タイピング記録・WebSocketチャット | 展示用に制作したSVG |
| ポートフォリオ | [ホーム画面用アイコン](../../../public/icon.png) |

## [public/images/scene/osaka-day.webp](../../../public/images/scene/osaka-day.webp)

大阪をイメージした横長の風景。人物と猫は創作イラスト。

<details>
<summary>生成時の指示</summary>

```text
Use case: stylized-concept
Asset type: finished full-bleed scenic pixel art panorama for the top of a Japanese developer's personal website. Generate only the landscape illustration, no website mockup, no UI.
Primary request: A gorgeous airy wide 3:1 panorama (target 2880 x 960) of an Osaka riverside on a fine breezy summer morning in Japan. It feels like standing in a hand-crafted 16-bit Japanese adventure game. Left-to-right asymmetrical composition. A quiet place to write code.
Subject: Place one charming small-scale pixel sprite of a young adult Japanese male developer, tousled short ink-black hair, light gray hoodie with hood down, deep navy trousers, white sneakers, sitting on a grassy riverbank in 3/4 back view facing left, typing on an open space-gray laptop on his knees. He has a little navy backpack on the grass and a tiny white cat sitting beside him looking out towards the city. The developer is the focal point at x=76%, head at y=37%, feet y=88%; show the whole silhouette. In the distance across a sparkling blue river, a distinctly Japanese city of pale blue low apartments with antennas, rooftops, one recognizable steel Tsutenkaku observation tower with a red tip at x=62%, a blue truss railway bridge with a small red-and-cream commuter train crossing, hazy distant mountains. White fluffy sunlit towering cumulus clouds with pale lilac blue shadows mainly towards the right. A few birds. On the far RIGHT ONLY, the sunlit green leaves of a large shade tree frame the top right corner, with shade beneath and tiny white and yellow flowers in the grass. Crisp richly shaded blue-green grassy riverbank slopes upwards towards the RIGHT edge.
Composition: EXTREME WIDE CINEMASCOPE, very important to keep the entire LEFT 48% of the canvas as clean light airy pale sky blue negative space, very quiet and luminous for us to overlay text later. All through the left half, horizon and buildings and water should stay very low, strictly in the bottom 14% of the canvas. No objects above this horizon on the left. Sky is pale powder blue on left, blending into vibrant azure blue on the upper right. The scene flows continuously across the whole width. Detailed mid-ground and foreground are concentrated on the RIGHT. No borders.
Style: exquisite authentic chunky pixel art, consistent clearly visible pixel grid as if drawn at 640 by 214 pixels, then nearest-neighbor upscaled. Visible stair-stepped edges, deliberate pixel clusters, finite palettes of flat color per object, dappled light, charming narrative details, crisp instantly readable silhouette of coder, laptop and cat. Optimistic, fresh, calm, polished, nostalgic. No outlines around the sky or clouds. No airbrush, no painterly strokes, no photographic textures, no vector-style curves, no gradients on objects. No text, lettering, captions, logos, characters on buildings, signs, watermark or interface anywhere.
```

</details>

## [public/images/scene/osaka-night.webp](../../../public/images/scene/osaka-night.webp)

横長の昼景から作成。

<details>
<summary>生成時の指示</summary>

```text
Use case: lighting-weather
Image 1 is the edit target, a wide continuous panoramic pixel landscape in Osaka. Create the night mode alternate of exactly this scene by changing ONLY colors and lighting to night time. Retain the EXACT 3:1 composition, shapes, the empty left half, edges, positions, scale and dimensions of every single object, figure, skyline, bridge, clouds and tree. Matching crisp chunky 16-bit pixel grid, no blur. No zoom or reframing.
A beautifully atmospheric clear starry night, deep ink midnight navy sky on the left becoming slightly lighter indigo cobalt blue towards the horizon. Keep the left half very dark and quiet with only a few scattered tiny pinprick pixel stars. Luminous small warm yellow crescent moon in the upper sky at x=58%, y=19% above the tower, gentle stars on the right; dark violet-blue clouds rim-lit by moonlight. Warm window lights in the distance, softly illuminated red tower, beautiful small pixelated gold reflections on dark water. The exact same developer in his gray hoodie and the tiny white cat sitting on the right are lit by a slight cyan glow from the screen and subtle silvery moonlight, with a few tiny yellow-green firefly pixels just above the foreground grass. Maintain a strong silhouette and crisp tree leaves. No text, signage, interface, or border. Output remains the same wide panorama.
```

</details>

## [public/images/scene/osaka-mobile-day.webp](../../../public/images/scene/osaka-mobile-day.webp)

横長の昼景をスマホ向けに再構成。

<details>
<summary>生成時の指示</summary>

```text
Use case: compositing
Asset type: full bleed mobile portrait version of this website illustration. The image is the sole reference: keep exactly its pixel art style, colors, developer at his laptop in a gray hoodie, white cat, Japanese Osaka skyline, tower, mountains, blue bridge, orange-and-white train, rippling river and grass.
Recompose into a NEARLY SQUARE, SLIGHTLY VERTICAL 9:10 illustration by EXTENDING CLEAR SKY upwards above the scene. The city and developer are now at the very bottom. Strict composition: leave the ENTIRE TOP 56 percent of the image completely clear, pale light powder blue sky, no tree, no leaves, no other details there, a very subtle almost flat pale blue sky from left to right. This sky area is reserved for overlaying web copy later. Put all the visual interest into the LOWER 44% only. The back view of the gray hoodie person coding on a laptop is at bottom right x=78%, the very TOP of his hair must be located at y=66%, his feet y=94%. White cat at x=61%. In the far distance tower x=40%, bridge and train on the left over river, grassy embankment on right. Fluffy white cumulus clouds with tops as high as y=55%, two tiny white birds y=59% towards left, a few green leaves on the lower right, sunny gentle blue. Bold crisp pixel grid, not smooth, intentionally chunky 16-bit pixel art, small color palette, one step boxy pixel edges, the exact original style. No writing, no lettering, no symbols, no UI anywhere. Full bleed illustration only.
```

</details>

## [public/images/scene/osaka-mobile-night.webp](../../../public/images/scene/osaka-mobile-night.webp)

スマホの昼景と横長の夜景を参照。

<details>
<summary>生成時の指示</summary>

```text
Use case: lighting-weather
Image 1 is the target to recolor, image 2 is a palette and atmosphere reference only. Change ONLY the colors, lighting and time of day of the first portrait image. Preserve the EXACT same 9:10 slightly taller-than-square framing of the first image. Do not zoom or change a single element, character, object or shape of the first image. Keep the whole top 55 percent as quiet dark sky for text added later, with just a few pinpricks of light.
Make it a night time alternate of the pixel art skyline in Image 1, in the same mood and palette as image 2. Dark navy midnight blue, slight indigo toward horizon. One small yellow crescent moon at the far top right (centered around x=85%, y=13%) with a few tiny distant stars, rim-lit violet-blue clouds, tiny warm lights in the windows of the city and on the tower, warm golden lights reflected in the dark river. The exact same seated developer, cat and backpack, illuminated by a faint silvery moonlight and a blue glow from the laptop, tiny yellow-green fireflies among the grass. Maintain same crisp chunky 16-bit pixel art style and flat, rectangular pixel clusters. Absolutely no writing, words, letters, borders, signs or interface.
```

</details>

## [public/images/works/nagara-radio.webp](../../../public/images/works/nagara-radio.webp)

[ながら放送](https://github.com/sintaro-katuta/nagara-broadcast) のアイコンを参照。

<details>
<summary>生成時の指示</summary>

```text
Use case: stylized-concept
Asset type: a wide, full-bleed 16:9 art cover for a tile featuring "ながら放送", a personal Japanese web radio service, on a designer-developer's portfolio. No website UI or text. Image 1 is the project's real orange logo, a small rounded lowercase m waveform squiggle. Use this exact graphic as a small manufacturer's mark in orange on the face of the radio.
Create an iconic, super appealing high-end 16-bit pixel art still life of a single small retro Japanese FM portable radio, angled slightly so we see the front and just a little of its right side and top. A delightfully textured warm ivory and satsuma-orange casing, curved corners, chunky square buttons, an upright folding dark carrying handle, short silver telescopic antenna diagonally pointing up to the right, one big round dark grille on left, orange tiny tuner scale with ticks and two small silver tuning knobs on right, small orange wavy mark. Some dark navy and ivory music notes float in the air around it, a couple tiny pixel sparkle crosses and curved white pixel broadcast waves. Very deliberate, thick pixel clusters, graphic, friendly, precisely shaded, clean silhouette and great contrast, sharp visible square pixels as if hand-drawn on a 280 x 158 canvas then upscaled, cheerful afternoon light. The background is a simple full bleed golden apricot/sunny orange, with a few lighter atmospheric pixel shapes and a beautiful burnt orange cast shadow underneath and towards right. Bright yet refined editorial art, just a few tangerine and honey hues on the background. Centered composition. The radio and antenna must fit fully within the central 77% of the height, with ample breathing room on all edges. No backdrop objects or scenery, no characters, no people. Full image all the way to the edge. No words, no typographic logo, no writing, no watermark, no frame.
```

</details>

## [public/images/works/mytimes.webp](../../../public/images/works/mytimes.webp)

[MyTimes](https://github.com/sintaro-katuta/MyTimes) のアプリのマークを参照。

<details>
<summary>生成時の指示</summary>

```text
Use case: stylized-concept
Asset type: polished Japanese 16-bit pixel art 16:9 landscape illustration for a portfolio tile for MyTimes, an app for taking quick notes in a chat.
Image 1: reference for the original app symbol ONLY. The icon is a charcoal black rounded speech balloon with a bottom-left short point and three horizontal orange lines (two long, the bottom one short). Reproduce that symbol accurately. Discard ALL letters and all text. Do not make a logo poster.
Illustration: cute vintage cream and pale blue desktop computer on a neat mint desk in a programmer's room, screen turned just slightly left, centered and dominant, with thick compact ivory rounded monitor, bevels, single slot, tiny green power light. Screen a solid pale mint displaying the app's large black speech balloon and its three orange lines centered. Show a small chunky ivory retro keyboard and wired mouse on desk in front. On the left of the computer a small green leafy indoor plant in a white ceramic pot, on the right an orange pencil in a cup and tiny stack of sticky notes. Just two small white chat puffs with pixel ellipses floating near the top sides of the computer, tiny sparkles. Colors are bright pastel turquoise, mint, pale aqua for the graphic background and desktop, with contrasting cream, deep navy and orange highlights on objects. Strong, sunny light from the left casts a few pale angled stripes on the mint wall. Keep this an airy focused composition with a simple clean background, friendly nostalgic late 1990s computer at the center, whole monitor and keyboard in frame, monitor takes up about 65% of image height. Graphic crisp clean pixel shapes, with a deliberately visible pixel grid, defined pixel outlines and clusters, hand-made at 300 by 169 and nearest-neighbor upscaled. Full-bleed, no borders. No people. Absolutely no text, no words, no lettering or watermarks or headers.
```

</details>

## [public/images/works/watawata.webp](../../../public/images/works/watawata.webp)

[わたわた](https://github.com/sintaro-katuta/watawata-play) のゲーム内素材を参照。

<details>
<summary>生成時の指示</summary>

```text
Use case: stylized-concept
Asset type: a wide, full-bleed 16:9 art cover for a portfolio tile for わたわた, a browser game about gathering fluff and making yarn in a farm workshop. Use only original character designs from these reference pictures. Image 1 and 2 are two different character model sheets. Use the TOP LEFT front view of each only, one pale yellow round dog-like jelly character with floppy ears, one round light lime fluffy character with two very small golden antlers and a halo of white fleece. Preserve cute simple faces, markings and proportions and chocolate brown outline. Image 3 is the reference for cotton puffs and the round golden ball of yarn, image 4 is the summery green landscape reference.
Draw a charming original 16-bit pixel art vignette showing those 2 characters next to one another, outdoors in an open bright spring-green meadow. One is hopping in the air next to the other. A round golden yarn ball at the center of the foreground, a couple of those pink and blue fluffy puffs of cotton around, little sparkles, dandelions, flowers, lush fields with a tiny red barn in distance, bright blue sky with tiny white clouds. Group of mascots fills 60 percent of width. Preserve the model silhouettes precisely. Cheerful, premium, deliberate chunky pixel art, crisp clusters like a real hand drawn Japanese game at 320 by 180 pixels then upscaled. Full image all the way to the edge. No UI, no arrows, no titles or lettering or numbers. No diagrams, no charts.
```

</details>

## [public/images/works/travel.webp](../../../public/images/works/travel.webp)

[Tsuzuri](https://github.com/sintaro-katuta/Tsuzuri) の旅行手帳とカメラの写真を参照。

<details>
<summary>生成時の指示</summary>

```text
Use case: stylized-concept
Asset type: polished Japanese 16-bit pixel art 16:9 landscape illustration, full bleed, a small portfolio tile for Tsuzuri, a travel planner and photo scrapbook app.
Redraw the content of the reference photo as a vibrant hand-pixelled 16-bit still life with a warm sunlit travel mood, composed for a widescreen 16:9 banner. The large open travel journal is the most important shape. Arrange on a honey-colored desk the leather bound journal with a watercolor map and a red dotted itinerary drawn along the coast, two small instant photos of a mountain and a beach on the journal pages. Add a small ivory coffee cup and saucer on the left and a silver and dark navy vintage film camera on the right. Behind, sunlight streams through a window and casts warm diagonal sun rays. Simple, charming, bold, very legible objects, warm ochre with cream, jade green, soft sky blue and dark espresso shadows. Keep the center of attention on the journal pages with the blue of the sea and the green of the mountains. Use neat hand-placed clusters, visible chunky pixels, crisp stair-step edges, graphic pixel outlines, rich colors arranged as if drawn at 300x169 and upscaled nearest neighbor. No smooth gradients. No hands, people, words, numbers, lettering or text, no watermark or interface. Keep the full journal inside the landscape frame with room all around it.
```

</details>

## [public/images/works/somio.webp](../../../public/images/works/somio.webp)

[Somio](https://github.com/sintaro-katuta/somio) の用途をもとに作成。

<details>
<summary>生成時の指示</summary>

```text
Use case: stylized-concept
Asset type: one full-bleed 16:9 project cover tile for a portfolio of Japanese apps. Small mobile alarm concept, 'Somio'. No text or logo.
Draw a beautifully designed chunky pixel art still life. A cute vintage twin-bell alarm clock in a rich periwinkle lavender blue case with chrome feet, tiny mechanical hammer and brass bells, a soft warm cream round dial with simple navy hands set at 7 o'clock, sits on a lavender nightstand. No numerals, only ticks. In the background a tranquil morning with a golden disk of a rising sun on the horizon, sunlit drifting pale peach and white pixel clouds and a soft purple sky, a few tiny twinkles. A hint of a little leafy houseplant on one side in soft silhouette. Warm light touching the rim, cool lilac shadows, peaceful early morning atmosphere. Centered composition, keep the whole clock, feet and bells comfortably in frame with some margin above and below. Hand-crafted polished Japanese 16-bit pixel artwork, medium-large pixel clusters with crisp stair-step edges as if at 300x169 and nearest neighbor upscaled, graphic and iconic. Color palette: lilac, periwinkle, blush peach, soft ivory, sunshine yellow, ink violet. Full bleed, no border, no letters, no labels or numerals or any text, no watermark or interface.
```

</details>
