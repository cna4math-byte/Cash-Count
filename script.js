window.onload = function() {
    calculate();
};

function calculate() {
    const units = [
        { id: 'u10000', val: 10000 },
        { id: 'u5000',  val: 5000 },
        { id: 'u1000',  val: 1000 },
        { id: 'u500',   val: 500 },
        { id: 'u100',   val: 100 },
        { id: 'u50',    val: 50 },
        { id: 'u10',    val: 10 },
        { id: 'u5',     val: 5 },
        { id: 'u1',     val: 1 }
    ];

    let total = 0;

    units.forEach(item => {
        const count = document.getElementById(item.id).value || 0;
        total += item.val * parseInt(count);
    });

    const sdAmount = document.getElementById('sd').value || 0;
    const safeAmount = document.getElementById('safe').value || 0;
    
    total += parseInt(sdAmount) + parseInt(safeAmount);

    document.getElementById('total-display').innerText = total.toLocaleString();
}

function resetForm() {
    document.getElementById('u10000').value = 0;
    document.getElementById('u5000').value = 3;
    document.getElementById('u1000').value = 10;
    document.getElementById('u500').value = 5;
    document.getElementById('u100').value = 20;
    document.getElementById('u50').value = 5;
    document.getElementById('u10').value = 20;
    document.getElementById('u5').value = 6;
    document.getElementById('u1').value = 20;
    document.getElementById('sd').value = 0;
    
    calculate();
}