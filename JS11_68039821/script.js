
function changeColor(color) {
    const colorMap = {
        red:   '#ff9999',
        green: '#99d999',
        blue:  '#3399ff'
    };
    document.body.style.backgroundColor = colorMap[color] || color;
}
