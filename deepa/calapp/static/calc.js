function append(d)
{
    var display=document.getElementById("screen").value+=d;

}
function calc()
{
    var expr=document.getElementById("screen").value;
    document.getElementById("screen").value=eval(expr);

}
function allclear()
{
    document.getElementById("screen").value='';
}
