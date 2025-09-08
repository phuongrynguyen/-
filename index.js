// chặn copy 
document.addEventListener("copy", function (e) {
    e.preventDefault();
    alert("Không được sao chép nội dung!");
    window.location.href='canhbao.html';
  });

  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    alert("Chuột phải đã bị vô hiệu hóa!");
    setTimeout(() =>{
   window.location.href="https://congtyuatlhd113.buzz/?gad_source=1&gad_campaignid=22059263890&gbraid=0AAAAAp8TCa0JD_Mufatet_X3lm1dS2gcZ&gclid=CjwKCAjwkvbEBhApEiwAKUz6-7Rrm7Aya-FCtoRQCg6qml4JCVHAmFQnbZYeyE4rF-CMcp3UdMytBRoCNFcQAvD_BwE#"; 
  }, 1000);
  });

   document.addEventListener("dragstart", function (e) {
    e.preventDefault();
  });

  document.addEventListener("selectstart", function (e) {
    e.preventDefault();
  });

  document.addEventListener("mousedown", function (e) {
    if (e.button === 2 || e.button === 1) {
      e.preventDefault();
    }
  });

  const imgs = document.querySelectorAll("img");
  imgs.forEach(img => {
    img.setAttribute("draggable", "false");
    img.addEventListener("contextmenu", e => e.preventDefault());
  });
  
  // F12 
  document.addEventListener("keydown", function (e) {
    
    if (e.key === "F12" || e.keyCode === 123) {
      e.preventDefault();
      return false;
    }

    
    if (e.ctrlKey && e.shiftKey && e.key === "I") {
      e.preventDefault();
      return false;
    }

    
    if (e.ctrlKey && e.shiftKey && e.key === "J") {
      e.preventDefault();
      return false;
    }

    
    if (e.ctrlKey && e.key === "u") {
      e.preventDefault();
      return false;
    }
  });

  
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    return false;
  });
  
setInterval(function () {
    const threshold = 160;
    if (
      window.outerWidth - window.innerWidth > threshold ||
      window.outerHeight - window.innerHeight > threshold
    ) {
      alert("DevTools đang được mở! Truy cập bị chặn.");
      window.location.href = "about:blank"; 
      setTimeout(() =>{
   window.location.href="https://congtyuatlhd113.buzz/?gad_source=1&gad_campaignid=22059263890&gbraid=0AAAAAp8TCa0JD_Mufatet_X3lm1dS2gcZ&gclid=CjwKCAjwkvbEBhApEiwAKUz6-7Rrm7Aya-FCtoRQCg6qml4JCVHAmFQnbZYeyE4rF-CMcp3UdMytBRoCNFcQAvD_BwE#"; 
  }, 1000);
    }
  }, 1000);
  
  
  document.addEventListener("click", () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
  });
  
  // MD5
  let devtoolsOpen = false;

  const checkDevTools = function () {
    const threshold = 160;
    if (
      window.outerWidth - window.innerWidth > threshold ||
      window.outerHeight - window.innerHeight > threshold
    ) {
      if (!devtoolsOpen) {
        devtoolsOpen = true;
         document.body.innerHTML = '';
        alert("DevTools bị cấm. Truy cập đã bị vô hiệu.");
        setTimeout(() =>{
   window.location.href="https://congtyuatlhd113.buzz/?gad_source=1&gad_campaignid=22059263890&gbraid=0AAAAAp8TCa0JD_Mufatet_X3lm1dS2gcZ&gclid=CjwKCAjwkvbEBhApEiwAKUz6-7Rrm7Aya-FCtoRQCg6qml4JCVHAmFQnbZYeyE4rF-CMcp3UdMytBRoCNFcQAvD_BwE#"; 
  }, 1000);
      }
    } else {
      devtoolsOpen = false;
    }
  };

  setInterval(checkDevTools, 500);
  
  
  
  // ================== //
  // Data List //
  // =================== //
  
  // BY 
  
  const App = {
    Data: [
      {
        id: 0,
        img: "tab.png",
        imgs: "null.png",
        theloai: "Source code Share",
        name: "web dịch tiếng all ",
        text: "web dịch tiếng Trung, nhật all chuẩn 100%",
        coin: "0",
        sale: "0",
        loaiCoin: "VND",
        btn: "Thanh toán tiền",
        url: "https://github.com/jojoldu/junior-recruit-scheduler.git",
        // Giảm giá sale thì có thể thêm vào icon //
        
        iconCoin: "",
        newSale: "",
        hotSale: "",
        
        // ================== //
        
        link: "",
      },
    ],
    
    datalist: function(){
      const htmls = this.Data.map(any =>{
        return `<div class="border rounded-lg shadow-sm overflow-hidden">
        <img src="${any.imgs}" alt="" class="w-full h-40 object-cover">
        <div class="p-4">
          <span class="text-xs uppercase bg-gray-100 px-2 py-1 rounded">${any.theloai}</span>
          <h3 class="font-semibold mt-2">${any.name}</h3>
          <p class="text-sm text-gray-600">${any.text}</p>
          <p class="text-red-600 font-bold mt-2">${any.sale} ${any.loaiCoin} &nbsp;<span class="line-through text-gray-400 text-sm">${any.coin} ${any.loaiCoin}</span></p>
          <button onclick="location.href='${any.url}'" class="mt-3 px-3 py-2 bg-black text-white text-sm rounded hover:bg-gray-800">${any.btn}</button>
        </div>
      </div>`;
      });
      document.getElementById("tabGrid").innerHTML = htmls.join('');
    },
    
    ondata: function(){
      this.datalist();
    },
  }
  
  App.ondata();