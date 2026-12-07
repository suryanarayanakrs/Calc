
function display(i)
{
    document.getElementById('c').value += i;
}
function operator(j)
{
    document.getElementById('c').value += j;
}
function Answer()
{
    var z = document.getElementById('c').value;
    document.getElementById('c').value = eval(z);
}
function AC()
{
    document.getElementById('c').value = "";
}
window.AC = AC;