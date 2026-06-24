$(document).ready(function () {
   new fullpage('#fullpage', {
      navigation: true,
      responsiveWidth: 1280,
      anchors: ['menu1', 'menu2', 'menu3', 'menu4', 'menu5', 'menu6'],
      navigationTooltips: ['nintendo', 'joycon', 'playmode', 'customizing', 'function', 'software'],
      autoScrolling: true,
   });

   const sft = new Swiper('.sft', {
      autoplay: {
         delay: 15000,  // 슬라이드가 머무르는 시간, 5000=5초
         disableOnInteraction: false,  // false로 설정하면 스와이프 후 자동 재생이 비활성화 되지 않음
      },

      scrollbar: {
         el: '.swiper-scrollbar',

      },

      //centeredSlides: true,  // 첫번째 슬라이드 가운데 배치
      slidesPerView: '1',  // 한 슬라이드에 보여줄 갯수
      speed: 1500,  // 슬라이드 동작 속도
   });










   // playmode 슬라이드
   const playmode_slide = new Swiper('.playmode_slide', {

      //centeredSlides: true,  // 첫번째 슬라이드 가운데 배치
      slidesPerView: '1',  // 한 슬라이드에 보여줄 갯수
      spaceBetween: 0,  // 슬라이드 사이 여백
      freeMode: true,
      loop: false,  // 슬라이드 반복 여부

   });




   //CUSTOMIZING 버튼
   $('#customizing .section_img img:nth-child(n+3):nth-child(-n+5)').hide();
   $('#customizing .section_img img:nth-child(n+7)').hide();

   $('.red').click(function () {
      $('#customizing .section_img img:nth-child(n+3):nth-child(-n+5)').hide();
      $('#customizing .section_img img:nth-child(2)').fadeIn();
   });

   $('.green').click(function () {
      $('#customizing .section_img img:nth-child(2), #customizing .section_img img:nth-child(n+4):nth-child(-n+5)').hide();
      $('#customizing .section_img img:nth-child(3)').fadeIn();
   });

   $('.purple').click(function () {
      $('#customizing .section_img img:nth-child(5), #customizing .section_img img:nth-child(n+2):nth-child(-n+3)').hide();
      $('#customizing .section_img img:nth-child(4)').fadeIn();
   });

   $('.blue').click(function () {
      $('#customizing .section_img img:nth-child(n+2):nth-child(-n+4)').hide();
      $('#customizing .section_img img:nth-child(5)').fadeIn();
   });




   $('.skyblue').click(function () {
      $('#customizing .section_img img:nth-child(n+7)').hide();
      $('#customizing .section_img img:nth-child(6)').fadeIn();
   });

   $('.pink').click(function () {
      $('#customizing .section_img img:nth-child(6), #customizing .section_img img:nth-child(n+8):nth-child(-n+9)').hide();
      $('#customizing .section_img img:nth-child(7)').fadeIn();
   });

   $('.orange').click(function () {
      $('#customizing .section_img img:nth-child(9), #customizing .section_img img:nth-child(n+6):nth-child(-n+7)').hide();
      $('#customizing .section_img img:nth-child(8)').fadeIn();
   });

   $('.yellow').click(function () {
      $('#customizing .section_img img:nth-child(n+6):nth-child(-n+8)').hide();
      $('#customizing .section_img img:nth-child(9)').fadeIn();
   });


   $('.color_box1>li>a').click(function () {
      $(this).parent().addClass('active').siblings().removeClass('active');
   });

   $('.color_box2>li>a').click(function () {
      $(this).parent().addClass('active').siblings().removeClass('active');
   });




   //기능 및 사양, 탭 메뉴
   $('#function .product li:nth-of-type(n+2)').hide();
   $('#function .tap li a span').hide();

   $('#function .nav01').click(function () {
      $('.dock, .grip, .strap, .joy_con').hide();
      $('.main').fadeIn();
      $('.nav02 span, .nav03 span, .nav04 span, .nav05 span').hide();
      $('.nav01 span').fadeIn();
   });

   $('#function .nav02').click(function () {
      $('.main, .grip, .strap, .joy_con').hide();
      $('.dock').fadeIn();
      $('.nav01 span, .nav03 span, .nav04 span, .nav05 span').hide();
      $('.nav02 span').fadeIn();
   });

   $('#function .nav03').click(function () {
      $('.main, .dock, .strap, .joy_con').hide();
      $('.grip').fadeIn();
      $('.nav01 span, .nav02 span, .nav04 span, .nav05 span').hide();
      $('.nav03 span').fadeIn();
   });

   $('#function .nav04').click(function () {
      $('.main, .dock, .grip, .joy_con').hide();
      $('.strap').fadeIn();
      $('.nav01 span, .nav02 span, .nav03 span, .nav05 span').hide();
      $('.nav04 span').fadeIn();
   });

   $('#function .nav05').click(function () {
      $('.main, .dock, .grip, .strap').hide();
      $('.joy_con').fadeIn();
      $('.nav01 span, .nav02 span, .nav03 span, .nav04 span').hide();
      $('.nav05 span').fadeIn();
   });

   $('.tap>li>a').click(function () {
      $(this).parent().addClass('active').siblings().removeClass('active');
   });
   



   //software 동영상 플레이
   $('.play').hide();

   $('.play').click(function () {
      $('.play').hide();
      $('.pause').show();
      sft.autoplay.start();
   });

   $('.pause').click(function () {
      $('.pause').hide();
      $('.play').show();
      sft.autoplay.stop();
   });

});

/*

$(document).ready(function () {
   // 토글버튼 체크에따라 닌텐도 화면 변화 
   $('#toggle_btn').on('click', function () {
      if ($(this).prop('checked')) {
         $(".section_img").removeClass("img:nth-of-type(3)");
      } else {
         $(".section_img").addClass("img:nth-of-type(3)");
      }
   });


   //기능 및 사양, 탭 메뉴
   $('.tap_img li:first-child').addClass('active');

   $('.tap_img li').click(function () {
      $(this).addClass('active').siblings().removeClass('active'); //.이 들어가지 않음 
   });

   $('.tap_img li:not(:first-of-type) span').hide();


});

*/

