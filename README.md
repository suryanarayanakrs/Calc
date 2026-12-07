# Ex.06 Design of a Standard Calculator
## Date:07.12.2026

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
calculated.html

<html>
    <head>
        <title>my calculated</title>
        <link rel="stylesheet" href="calculated.css">
    </head>
    <body>
        <div class="box">
        <div class="cal">
            <div class="c">
                <input type="text" id="c"><br><br>
            </div><br>
            <div class="c">
                <button onclick="AC()">C</button>
                <button onclick="display('(')">(</button>
                <button onclick="display(')')">)</button>
                <button onclick="operator('/')">/</button><br>
            </div>
            <br>
            <div class="c">
                <button onclick="display('1')">1</button>
                <button onclick="display('2')">2</button>
                <button onclick="display('3')">3</button>
                <button onclick="operator('+')">+</button><br>
            </div>
            <br>
            <div class="c">
                <button onclick="display('4')">4</button>
                <button onclick="display('5')">5</button>
                <button onclick="display('6')">6</button>
                <button onclick="operator('-')">-</button><br>
            </div>
            <br>
            <div class="c">
                <button onclick="display('7')">7</button>
                <button onclick="display('8')">8</button>
                <button onclick="display('9')">9</button>
                <button onclick="operator('*')">*</button><br>
            </div>
            <br>
            <div class="c">
                
                <button onclick="display('0')">0</button>
                <button onclick="operator('.')">.</button>
                <button onclick="display('00')">00</button>
                <button onclick="Answer()">=</button><br>
            </div>
        </div>    
            <h2>SURYA NARAYANA K R S(26017252)</h2>       
            <script src="calculated.js"></script>
          
        </div>        
    </body>
</html>


calculated.css


.cal
{
    border: 10px solid black;
    align-items: center;
    width:25%;
    padding:30px;
    background:linear-gradient(blue,green,yellow);
    
}
.c
{
    font-size:x-large;
    display: flex;
    justify-content: space-evenly;    
    margin-left: 19px;
}
button
{
    font-size: large;
    background-size:20px;
    width: 15%;
    box-shadow: 3px 6px 2px;
}
input
{
    width: 80%;
    height: 50px;
    box-shadow: 3px 6px 2px;
}
.box
{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-top: 12%;
}
h2
{
    text-align: center;
}
body
{
    background-color: aqua;
}


calculated.js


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


```


## OUTPUT:

![alt text](<Screenshot (82).png>)

![alt text](<Screenshot (83).png>)



## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
