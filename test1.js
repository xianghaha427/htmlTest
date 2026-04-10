console.log("外联样式");
//window可以省略
window.alert("外联样式显示");
alert("外联样式显示");

// 变量
var v = 2;
//建议使用let
let a = 5;

let username = "xiangxiang";
let age = 18;

// 常量
const b = 10;

console.log("a=" + a, "b=" + b);

console.log("name=" + username, "age=" + age);

//条件判断
if (age > 17) {
  console.log("老了");
} else {
  console.log("年轻");
}

//循环语句
for (let i = 0; i < 10; i++) {
    console.log(i);
}
for (let i = 0; i < 10; i++) {
    if (i==5) {
        continue;
    }
    console.log(i);
}

console.log("while循环");
let count=0;
while (count<10) {
    if (count==5) {
        break;
    }
    console.log(count); 
    count++;
}

//函数
function hello(){
    console.log("hello");
}

function hello_name(username){
    console.log("hello,"+username);
}

function hello_name_return(username){
    return "hello,"+username;
}
hello();
hello_name(username);
let result=hello_name_return(username);
console.log(result);

//DOM(document object model)
let element_id=document.getElementById('Style1');
console.log(element_id);

let element_class=document.getElementsByClassName('fixed-box')[0];
console.log(element_class);

let element_tag=document.getElementsByTagName('p')[0];
console.log(element_tag);

//DOM修改
//修改内容
// innerHTML 适合操作带标签的内容，innerText 只操作纯文本;innerhtml适合操作标签中含有标签的
//这里相当于在p标签内部创建一个a标签
element_tag.innerHTML ='<a href="https://www.xianghaha.site/" target="_blank">这是我的博客(change)</a>';
//如果将这个带标签的文本使用innerText就只会生成文本,不会生成链接
element_id.innerText ='标题';
element_id.innerText ='<a href="https://www.xianghaha.site/" target="_blank" class="style1">这是我的博客</a>';

//修改样式
element_tag.style.color = 'red';
//强制设置父元素样式并强制继承
element_tag.querySelector('a').style.color = 'inherit';
element_id.style.fontSize = '20px';

//设置事件
let button_element=document.getElementsByTagName('button')[0];
console.log(button_element);

//方式一
button_element.onclick = function () {
    alert('DOM属性按键触发');
}
//方式二 
button_element.addEventListener('click',function(){ //两个参数,第一个是按钮事件类型,第二个是事件函数
    alert('DOM Listener触发了')
})
//这两个会覆盖html中定义的事件; 但是两者之间不会影响,可以同时触发

 


