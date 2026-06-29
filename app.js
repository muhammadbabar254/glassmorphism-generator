const blur = document.getElementById("blur");
const opacity = document.getElementById("opacity");
const borderColor = document.getElementById("borderColor");

const preview = document.getElementById("preview");
const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

function updatePreview() {

    preview.style.backdropFilter = `blur(${blur.value}px)`;
    preview.style.background = `rgba(255,255,255,${opacity.value})`;
    preview.style.border = `1px solid ${borderColor.value}`;

}

generateBtn.addEventListener("click", () => {

    let css = `
backdrop-filter: blur(${blur.value}px);
background: rgba(255,255,255,${opacity.value});
border: 1px solid ${borderColor.value};
border-radius: 12px;
`;

    output.value = css;
});

copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(output.value);

    copyBtn.innerText = "Copied ✔";

    setTimeout(() => {
        copyBtn.innerText = "Copy CSS";
    }, 1200);

});

blur.addEventListener("input", updatePreview);
opacity.addEventListener("input", updatePreview);
borderColor.addEventListener("input", updatePreview);

// init
updatePreview();