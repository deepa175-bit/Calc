# Ex.06 Design of a Standard Calculator
## Date:08-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html

<html>
<head>
  <h2>Deepalakshmi S (26014071)</h2>
  <h2>Calculator</h2>
  <title>Calculator</title>
  <link rel="stylesheet" href="calc.css">
  <script src="calc.js"></script>
</head>
<body>
<div class="calc">
   <input type="text" id="screen" disabled>

    <button onclick="append('1')">1</button>
    <button onclick="append('2')">2</button>
    <button onclick="append('3')">3</button>
    <button onclick="append('/')">/</button><br><br>
    <button onclick="append('4')">4</button>
    <button onclick="append('5')">5</button>
    <button onclick="append('6')">6</button>
    <button onclick="append('*')">*</button><br><br>
    <button onclick="append('7')">7</button>
    <button onclick="append('8')">8</button>
    <button onclick="append('9')">9</button>
    <button onclick="append('-')">-</button><br><br>
    <button onclick="append('0')">0</button>
    <button onclick="calc()">=</button>
    <button onclick="append('+')">+</button>
    <button onclick="allclear()">Clear</button>
  </div>
</div>

</body>
</html>

calc.css

.calc 
{
  border:10px solid rgb(9, 9, 9);
  background: #d4bfbf;
  padding: 15px;
  border-radius: 10px;
  width: 200px;
  gap:10px;
}


button
{
  width: 20%;
  padding: 5px;
  font-size: 10px;
  border: 2px solid pink;
  border-radius: 10px;
  background:silver;
  height: 45px;
  
}

calc.js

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


```

## OUTPUT:
![alt text](image-1.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
