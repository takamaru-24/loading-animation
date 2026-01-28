window.onload = function () {
    setTimeout(() => { //擬似的にロード時間を作る
        // loaderを消す。
        const loader = document.querySelector(".loader");
        loader.classList.add("loaded");
        //contentを見せる。


        const content = this.document.querySelector(".content");
        content.style.visibility = "visible";


    }, 2500);


};