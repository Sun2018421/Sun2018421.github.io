(() => {
    const canvas = document.createElement('canvas');
    const width = canvas.width = 480;
    const height = canvas.height = 300;
    const context = canvas.getContext('2d');
    if (!context) return;

    canvas.className = 'starfield';
    canvas.setAttribute('aria-hidden', 'true');

    const themes = [
        {
            name: 'violet-nebula',
            palette: ['#090e26', '#101638', '#171f4c', '#242963', '#383579', '#51408c', '#704e9e', '#9262ab'],
            shape: (x, y) => 4.1 - Math.abs(y - (.08 - .7 * x)) * 8,
            texture: 6, stars: 680, brightStars: 18
        },
        {
            name: 'teal-clouds',
            palette: ['#051620', '#09252d', '#103943', '#17505a', '#1d666b', '#33847f', '#52a297', '#7ebeb0'],
            shape: (x, y) => {
                const left = Math.hypot((x + .34) * 2.4, (y + .24) * 3);
                const right = Math.hypot((x - .31) * 2.7, (y - .18) * 3.6);
                return 4.8 - Math.min(left, right) * 4.8;
            },
            texture: 8, stars: 360, brightStars: 10
        },
        {
            name: 'ember-arc',
            palette: ['#190d21', '#2d1429', '#442034', '#603039', '#813c40', '#a65345', '#c87853', '#e3a470'],
            shape: (x, y) => {
                const radius = Math.hypot(x * 1.1, (y - .57) * 1.2);
                return 5.3 - Math.abs(radius - .67) * 20;
            },
            texture: 5, stars: 480, brightStars: 14
        },
        {
            name: 'ringed-planet',
            palette: ['#060c20', '#0b132d', '#101b3c', '#19264a', '#213059', '#2c3c6b'],
            shape: (x, y) => 1.6 - Math.abs(y + .17 + x * .25) * 2,
            texture: 3, stars: 270, brightStars: 8
        },
        {
            name: 'aurora-curtains',
            palette: ['#061727', '#0a2937', '#104447', '#176359', '#21806b', '#38a07f', '#69bd94', '#a3d5ae'],
            shape: (x, y) => {
                const wave = Math.sin(x * 8 + .7) * .13 + Math.sin(x * 3 - .8) * .08;
                return 4.5 - Math.abs(y - wave) * 15 - Math.abs(x) * 1.8;
            },
            texture: 5, stars: 460, brightStars: 12
        },
        {
            name: 'spiral-galaxy',
            palette: ['#0b0d26', '#171335', '#28204b', '#3e2c68', '#5c3d82', '#8051a0', '#ac6fba', '#d4a0d0'],
            shape: (x, y) => {
                const radius = Math.hypot(x * 1.25, y * 1.65) + .045;
                const arm = Math.abs(Math.sin(Math.atan2(y * 1.65, x * 1.25) * 2.4 - Math.log(radius) * 3.4));
                return 5.8 - arm * 7 - radius * 7;
            },
            texture: 5, stars: 570, brightStars: 16
        },
        {
            name: 'supernova',
            palette: ['#120b25', '#271337', '#431d48', '#682b5a', '#963e67', '#c75c78', '#e58b8f', '#f3c1a2'],
            shape: (x, y) => {
                const radius = Math.hypot(x * 1.15, y * 1.5);
                return 5.5 - radius * 13 + Math.sin(radius * 42) * Math.max(0, 1 - radius) * 1.1;
            },
            texture: 4, stars: 390, brightStars: 20
        },
        {
            name: 'asteroid-belt',
            palette: ['#071321', '#0c1d30', '#152a3d', '#20374a', '#30475a', '#435a68', '#5b7278'],
            shape: (x, y) => 3.8 - Math.abs(y - Math.sin(x * 3) * .04) * 11 - Math.abs(x) * 1.4,
            texture: 5, stars: 300, brightStars: 9
        },
        {
            name: 'binary-worlds',
            palette: ['#0a1026', '#101934', '#182443', '#243256', '#30456a', '#415b7b', '#59748e'],
            shape: (x, y) => {
                const left = Math.hypot((x + .28) * 1.3, (y - .14) * 1.6);
                const right = Math.hypot((x - .27) * 1.5, (y + .15) * 1.8);
                return 3.8 - Math.min(left, right) * 2.2;
            },
            texture: 3, stars: 240, brightStars: 8
        },
        {
            name: 'magenta-rift',
            palette: ['#10091f', '#24102f', '#401744', '#652052', '#8e2d65', '#b9447d', '#d96b9a', '#efa3ba'],
            shape: (x, y) => 4.8 - Math.abs(x - .16 * Math.sin(y * 8)) * 13 - Math.abs(y) * 2,
            texture: 6, stars: 530, brightStars: 14
        },
        {
            name: 'golden-spiral',
            palette: ['#17111b', '#30202a', '#50302e', '#754333', '#9b5b3d', '#c17b4b', '#dda568', '#f1d09b'],
            shape: (x, y) => {
                const radius = Math.hypot(x, y * 1.3) + .05;
                const arm = Math.abs(Math.sin(Math.atan2(y * 1.3, x) * 2 - Math.log(radius) * 3));
                return 5.2 - arm * 6.5 - radius * 7;
            },
            texture: 4, stars: 420, brightStars: 12
        },
        {
            name: 'comet-trail',
            palette: ['#071326', '#0c2039', '#12334e', '#1a4d68', '#287184', '#39979a', '#63b9ad', '#a0d9c2'],
            shape: (x, y) => 4.6 - Math.abs(y - x * .45) * 9 - Math.abs(x) * 2,
            texture: 5, stars: 330, brightStars: 9
        },
        {
            name: 'twin-spirals',
            palette: ['#0b1024', '#171732', '#28234d', '#40316c', '#60438a', '#8858a5', '#b579bd', '#dfadd1'],
            shape: (x, y) => {
                const a = Math.hypot((x + .24) * 1.3, (y + .08) * 1.5) + .04;
                const b = Math.hypot((x - .24) * 1.3, (y - .08) * 1.5) + .04;
                const armA = Math.abs(Math.sin(Math.atan2(y + .08, x + .24) * 2 - Math.log(a) * 3));
                const armB = Math.abs(Math.sin(Math.atan2(y - .08, x - .24) * 2 - Math.log(b) * 3));
                return Math.max(4.8 - armA * 6 - a * 7, 4.8 - armB * 6 - b * 7);
            },
            texture: 4, stars: 520, brightStars: 15
        },
        {
            name: 'star-cluster',
            palette: ['#090f28', '#101a39', '#19294e', '#253d67', '#365782', '#4f76a0', '#77a0bc', '#b3d0d0'],
            shape: (x, y) => {
                const r = Math.hypot(x * 1.1, y * 1.5);
                return 5.6 - r * 8 - Math.abs(Math.sin(Math.atan2(y, x) * 9 + r * 20)) * 1.5;
            },
            texture: 4, stars: 1050, brightStars: 24
        },
        {
            name: 'planetary-eclipse',
            palette: ['#090c1c', '#14172a', '#252239', '#3b2c49', '#59405e', '#795575', '#9a718b', '#c09aa2'],
            shape: (x, y) => 4.2 - Math.abs(Math.hypot(x * 1.1, y * 1.6) - .45) * 10,
            texture: 4, stars: 430, brightStars: 16
        },
        {
            name: 'crimson-nebula',
            palette: ['#160a1a', '#2a1024', '#471629', '#681f31', '#8b2e3b', '#ae494a', '#d1745c', '#edaa81'],
            shape: (x, y) => {
                const wave = .22 * Math.sin(x * 5) + .08 * Math.sin(x * 12 + 1);
                return 4.8 - Math.abs(y - wave) * 11 - Math.abs(x) * 1.5;
            },
            texture: 6, stars: 390, brightStars: 13
        },
        {
            name: 'ice-rings',
            palette: ['#071525', '#0c2036', '#16344c', '#24516c', '#36728b', '#5998aa', '#8ac0c2', '#d0e4d4'],
            shape: (x, y) => {
                const r = Math.hypot(x * 1.35, y * 1.7);
                return 5 - Math.abs(r - .38) * 17 - Math.max(0, r - .55) * 5;
            },
            texture: 3, stars: 510, brightStars: 18
        },
        {
            name: 'violet-cloud-sea',
            palette: ['#0c1029', '#151638', '#211c4b', '#302766', '#45377f', '#5c4c96', '#8273b2', '#b4a4d0'],
            shape: (x, y) => {
                const a = Math.hypot((x + .25) * 2, (y - .04) * 3);
                const b = Math.hypot((x - .27) * 2.4, (y + .18) * 2.7);
                return 4.9 - Math.min(a, b) * 4.2 + Math.sin(x * 10 + y * 8) * .7;
            },
            texture: 7, stars: 610, brightStars: 17
        },
        {
            name: 'blue-shockwave',
            palette: ['#071022', '#0b1a36', '#122a53', '#1a3d72', '#275995', '#3d7cb3', '#70a9cb', '#b5d9e3'],
            shape: (x, y) => {
                const r = Math.hypot(x * .9, y * 1.4);
                return 5.2 - Math.abs(r - (.24 + .05 * Math.sin(Math.atan2(y, x) * 5))) * 16 - r * 3;
            },
            texture: 4, stars: 470, brightStars: 16
        },
        {
            name: 'green-galaxy',
            palette: ['#071912', '#0c2a20', '#124331', '#1b5d40', '#287a50', '#41945f', '#75b17a', '#b6d29a'],
            shape: (x, y) => 4.4 - Math.abs(y - .2 * Math.sin(x * 4) - .08 * x) * 12 - Math.abs(x) * 2.2,
            texture: 6, stars: 360, brightStars: 11
        },
        {
            name: 'cosmic-dust',
            palette: ['#111020', '#211832', '#352245', '#4d2f58', '#69406b', '#885781', '#ad7699', '#d3a0b0'],
            shape: (x, y) => 4.7 - Math.abs(y - .12 * Math.sin(x * 7) - .1 * Math.cos(x * 3)) * 8 - Math.abs(x) * 1.4,
            texture: 8, stars: 760, brightStars: 20
        }
    ];
    const previousTheme = history.state?.starfieldTheme;
    const choices = themes.filter(theme => theme.name !== previousTheme);
    const theme = choices[Math.floor(Math.random() * choices.length)];
    canvas.dataset.theme = theme.name;
    history.replaceState({ ...history.state, starfieldTheme: theme.name }, '');

    // Blend several scales of random values, then quantize the clouds into pixel-art bands.
    const clouds = new Float32Array(width * height);
    for (const size of [96, 48, 24, 12, 6, 3]) {
        const columns = Math.ceil(width / size) + 1;
        const rows = Math.ceil(height / size) + 1;
        const grid = Float32Array.from({ length: columns * rows }, () => Math.random() - .5);
        const weight = Math.sqrt(size / 96);
        for (let y = 0; y < height; y++) {
            const fy = (y % size) / size;
            const v = fy * fy * (3 - 2 * fy);
            const row = Math.floor(y / size) * columns;
            for (let x = 0; x < width; x++) {
                const fx = (x % size) / size;
                const u = fx * fx * (3 - 2 * fx);
                const i = row + Math.floor(x / size);
                const top = grid[i] * (1 - u) + grid[i + 1] * u;
                const bottom = grid[i + columns] * (1 - u) + grid[i + columns + 1] * u;
                clouds[y * width + x] += (top * (1 - v) + bottom * v) * weight;
            }
        }
    }

    const direction = Math.random() < .5 ? -1 : 1;
    const offset = (Math.random() - .5) * .18;
    for (let x = 0; x < width; x++) {
        const u = (x / width - .5) * direction;
        for (let y = 0; y < height; y++) {
            const v = y / height - .5 + offset;
            const density = theme.shape(u, v) + clouds[y * width + x] * theme.texture;
            const index = Math.floor(density + Math.random() * .5);
            context.fillStyle = theme.palette[Math.max(0, Math.min(index, theme.palette.length - 1))];
            context.fillRect(x, y, 1, 1);
        }
    }

    const stars = ['#7886c5', '#a9baff', '#fff1c5', '#d8eaff'];
    for (let i = 0; i < theme.stars; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const bright = i < theme.brightStars;
        if (bright) {
            context.fillStyle = '#b1c8ff99';
            context.fillRect(x - 1, y, 3, 1);
            context.fillRect(x, y - 2, 1, 5);
        }
        context.fillStyle = bright ? '#fff8df' : stars[Math.floor(Math.random() * stars.length)];
        context.fillRect(x, y, 1, 1);
    }

    if (theme.name === 'asteroid-belt') {
        for (let i = 0; i < 28; i++) {
            const x = Math.floor(Math.random() * width);
            const centerY = height * (.5 + Math.sin(x / width * 6) * .04);
            const y = Math.floor(centerY + (Math.random() - .5) * 28);
            const size = 2 + Math.floor(Math.random() * 4);
            context.fillStyle = ['#8b8a91', '#b09c8e', '#687d8c'][i % 3];
            context.fillRect(x, y, size, 1);
            context.fillRect(x + 1, y - 1, Math.max(1, size - 2), 1);
            context.fillRect(x + 1, y + 1, Math.max(1, size - 2), 1);
        }
    }

    if (theme.name === 'ringed-planet') {
        const centerX = Math.floor(width * (.8 + Math.random() * .09));
        const centerY = Math.floor(height * (.2 + Math.random() * .12));
        const radius = 23 + Math.floor(Math.random() * 8);
        const bands = ['#273753', '#3a5378', '#57769c', '#739bbb', '#a6c5d5'];
        for (let y = -radius * 2; y <= radius * 2; y++) {
            for (let x = -radius * 2; x <= radius * 2; x++) {
                const u = x / radius;
                const v = y / radius;
                const ringY = v + u * .36;
                const ring = Math.hypot(u + v * -.36, ringY * 3.6);
                const distance = u * u + v * v;
                if (ring > 1.27 && ring < 1.94 && (distance > 1 || ringY > 0)) {
                    if (ring > 1.51 && ring < 1.64) continue;
                    context.fillStyle = ringY > 0 ? '#99acc9' : '#596c9e';
                } else if (distance <= 1) {
                    const light = (Math.sqrt(1 - distance) - u * .55 - v * .55);
                    const stripes = Math.sin(v * 16 + u * .85) * .7;
                    const band = Math.max(0, Math.min(4, Math.floor(1.1 + light * 2.9 + stripes)));
                    context.fillStyle = bands[band];
                } else {
                    continue;
                }
                context.fillRect(centerX + x, centerY + y, 1, 1);
            }
        }
    }

    if (theme.name === 'binary-worlds') {
        const planets = [
            { x: 115, y: 172, r: 20, colors: ['#356c83', '#4f9a9b', '#86bdad', '#c5d7b1'] },
            { x: 355, y: 111, r: 34, colors: ['#60477e', '#86649b', '#b886a4', '#dfb3a7'] }
        ];
        for (const planet of planets) {
            for (let y = -planet.r; y <= planet.r; y++) {
                for (let x = -planet.r; x <= planet.r; x++) {
                    const u = x / planet.r;
                    const v = y / planet.r;
                    const distance = u * u + v * v;
                    if (distance <= 1) {
                        const light = Math.sqrt(1 - distance) - u * .55 - v * .45;
                        const band = Math.max(0, Math.min(3, Math.floor(1 + light * 2 + Math.sin(v * 18) * .45)));
                        context.fillStyle = planet.colors[band];
                        context.fillRect(planet.x + x, planet.y + y, 1, 1);
                    }
                }
            }
        }
    }

    if (theme.name === 'planetary-eclipse') {
        const cx = 345 + Math.floor(Math.random() * 40);
        const cy = 100 + Math.floor(Math.random() * 50);
        const radius = 30 + Math.floor(Math.random() * 10);
        for (let y = -radius - 7; y <= radius + 7; y++) {
            for (let x = -radius - 7; x <= radius + 7; x++) {
                const distance = Math.hypot(x, y);
                if (distance > radius && distance < radius + 5) {
                    context.fillStyle = (x + y) % 3 ? '#e8a685' : '#f4d09a';
                    context.fillRect(cx + x, cy + y, 1, 1);
                } else if (distance <= radius) {
                    context.fillStyle = '#10101d';
                    context.fillRect(cx + x, cy + y, 1, 1);
                }
            }
        }
    }

    if (theme.name === 'comet-trail') {
        const x = Math.floor(width * (.58 + Math.random() * .16));
        const y = Math.floor(height * (.28 + Math.random() * .24));
        for (let i = 0; i < 38; i++) {
            const tail = i / 38;
            const px = x - Math.floor(i * 1.3);
            const py = y - Math.floor(i * .55) + Math.floor((Math.random() - .5) * (1 + tail * 7));
            context.fillStyle = i < 4 ? '#fff3cc' : i < 13 ? '#a6e4e5' : '#4b82b7';
            context.fillRect(px, py, Math.max(1, 4 - Math.floor(tail * 3)), 1);
        }
        context.fillStyle = '#fff8dc';
        context.fillRect(x, y, 4, 3);
    }

    document.body.prepend(canvas);
})();
