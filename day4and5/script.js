//76.
function analyzeCode() {

   
    const code =
        document.getElementById("code").value;

    
    const tryCount =
        (code.match(/try\s*\{/g) || []).length;

   
    const catchCount =
        (code.match(/catch\s*\(/g) || []).length;

   
    const importCount =
        (code.match(/\bimport\b/g) || []).length;

   
    const exportCount =
        (code.match(/\bexport\b/g) || []).length;


    document.getElementById("result")
    .textContent =
`
Try Blocks    : ${tryCount}
Catch Blocks  : ${catchCount}
Import Count  : ${importCount}
Export Count  : ${exportCount}
`;
}