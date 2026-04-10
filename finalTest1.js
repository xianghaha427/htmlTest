alert('开始表格增删改');

function addRow(){
    let tableA=document.getElementById('tableA');
    // console.log(tableA);
    //获取插入的位置
    let length=tableA.rows.length;
    let newRow=tableA.insertRow(length);
    console.log(newRow);

    let idCol=newRow.insertCell(0);
    let nameCol=newRow.insertCell(1);
    let actionCol=newRow.insertCell(2);

    idCol.innerHTML = '124';
    nameCol.innerHTML = 'haha';
    actionCol.innerHTML = '<button value="编辑" onclick="updateRow(this)">编辑</button><button value="删除" onclick="deleteRow(this)">删除</button>';
}

function deleteRow(button){
    let row=button.parentNode.parentNode;
    console.log(row);
    //删除数据
    row.parentNode.removeChild(row);
}


function updateRow(button){
    let row=button.parentNode.parentNode;
    console.log(row);
    let id=row.cells[0];
    let username=row.cells[1];
   //修改数据
   let inputId=prompt('请输入id:');
   let inputName=prompt('请输入名字:');

   id.innerHTML=inputId;
   username.innerHTML=inputName;
}

function resize(){
    let width = document.documentElement.clientWidth;
    document.documentElement.style.fontSize=(width / 10)+'px';
}
resize();
//在屏幕改变是自动执行
window.onresize = resize;