var studies = [];
var cookie;
loadCookie();
showStudies();
function addStudy() {
    var name = document.getElementById("studyName").value;
    var time = document.getElementById("studyTime").value;
    if (name == "" || time == "") {
        alert("入力してください");
        return;
    }
    studies.push({
        name: name,
        time: Number(time)//文字列を数値に変換
    });
    saveCookie();
    showStudies();
    document.getElementById("studyName").value = "";
    document.getElementById("studyTime").value = "";
}

function showStudies() {
    var displayArea = document.getElementById("displayArea");
    var text = "";
    var total = 0;
    for (var i = 0; i < studies.length; i++) {
        text = text + studies[i].name +" : " +studies[i].time +"時間<br>";
        total = total + studies[i].time;
    }
    if (studies.length == 0) {
        text = "まだ記録がありません";
    }
    displayArea.innerHTML = text;
    document.getElementById("totalTime").innerHTML =total + "時間";
}
function saveCookie() {
    document.cookie = "studies=" + encodeURIComponent(JSON.stringify(studies));
}
function loadCookie() {
    var cookies = document.cookie.split("; ");
//cookieを構造体のような状態、cookieの名前の文字列に戻していると認識してます。
    for (var i = 0; i < cookies.length; i++) {
        var data = cookies[i].split("=");
//cookie文字列それぞれを見ていき、＝で区切られている部分を引き離し配列の0番地にcookieの名前が来るようにした
        if (data[0] == "studies") {
            //配列の名前がstudiesのときにデコードして
            studies = JSON.parse(decodeURIComponent(data[1]));
            return;
        //文字列から配列に戻して値を返している
        }
    }
//cookieが見つからなかった場合に備えて初期値を設定しておいた
    studies = [];
}