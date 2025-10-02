document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    const pencilBtn = document.getElementById('pencil');
    const eraserBtn = document.getElementById('eraser');
    const brushBtn = document.getElementById('brush');
    const clearBtn = document.getElementById('clear');
    const colorPalette = document.getElementById('color-palette');
    const colorPickerToggle = document.getElementById('color-picker-toggle');
    const pickrContainer = document.getElementById('pickr-container');

    let isDrawing = false;
    let currentTool = 'pencil';
    let currentColor = '#000000';

    canvas.width = window.innerWidth * 0.8;
    canvas.height = window.innerHeight * 0.6;
    ctx.lineCap = 'round';

    function normalizeColor(color) {
        if (!color) return null;
        if (typeof color === 'object' && typeof color.toHEXA === 'function') {
            return `#${color.toHEXA().slice(0, 6).join('').toLowerCase()}`;
        }
        return color.toLowerCase();
    }

    function setActiveTool(tool) {
        document.querySelectorAll('.tool-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(tool).classList.add('active');
        currentTool = tool;
        if (currentTool !== 'eraser') {
            ctx.strokeStyle = currentColor;
        } else {
            ctx.strokeStyle = '#fff';
        }
    }

    function setActiveColorBox(color) {
        const normalizedNewColor = normalizeColor(color);
        document.querySelectorAll('.color-box').forEach(box => {
            box.classList.remove('active');
            if (normalizeColor(box.getAttribute('data-color')) === normalizedNewColor) {
                box.classList.add('active');
            }
        });
    }

    function setColor(color) {
        currentColor = color;
        if (currentTool !== 'eraser') {
            ctx.strokeStyle = currentColor;
        }
    }

    const pickr = Pickr.create({
        el: pickrContainer,
        theme: 'classic',
        default: currentColor,
        components: {
            preview: true,
            opacity: true,
            hue: true,
            interaction: {
                hex: true,
                rgba: true,
                input: true,
                clear: false,
                save: true
            }
        }
    });

    colorPickerToggle.addEventListener('click', () => {
        pickr.show();
    });

    pickr.on('change', (color) => {
        if (color) {
            const newColor = `#${color.toHEXA().slice(0, 6).join('')}`;
            setColor(newColor);
            setActiveColorBox(newColor);
        }
    });

    colorPalette.addEventListener('click', (e) => {
        if (e.target.classList.contains('color-box')) {
            const newColor = e.target.getAttribute('data-color');
            setColor(newColor);
            setActiveColorBox(newColor);
            pickr.setColor(newColor);
        }
    });

    pencilBtn.addEventListener('click', () => {
        setActiveTool('pencil');
    });

    eraserBtn.addEventListener('click', () => {
        setActiveTool('eraser');
    });

    brushBtn.addEventListener('click', () => {
        setActiveTool('brush');
    });

    clearBtn.addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    function startDrawing(e) {
        isDrawing = true;
        ctx.beginPath();
        draw(e);
    }

    function stopDrawing() {
        isDrawing = false;
        ctx.beginPath();
    }

    function draw(e) {
        if (!isDrawing) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (currentTool === 'pencil') {
            ctx.lineWidth = 2;
        } else if (currentTool === 'eraser') {
            ctx.lineWidth = 15;
        } else if (currentTool === 'brush') {
            ctx.lineWidth = 8;
        }

        ctx.lineTo(x, y);
        ctx.stroke();
    }

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    canvas.addEventListener('mousemove', draw);

    setActiveTool('pencil');
    const initialColor = document.querySelector('.color-box').getAttribute('data-color');
    setColor(initialColor);
    setActiveColorBox(initialColor);
    pickr.setColor(initialColor);
});
