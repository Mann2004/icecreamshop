(function($) {
	'use strict';

	/*====================
	Mean Menu JS
	======================*/
	jQuery('.mean-menu').meanmenu({ 
		meanScreenWidth: "991"
	});
    
    /*====================
	Menu Others Options JS
	======================*/  
	$(".nav-area .navbar-area .mobile-nav .dot-menu").on("click", function(){
		$(".nav-area .navbar-area .mobile-nav .container .container").toggleClass("active");
	});

	/*====================
	HERO SLIDER WRAP JS
	======================*/
	$('.hero-slider-wrap').owlCarousel({
		loop:true,
		margin:0,
		nav:true,
		mouseDrag:true,
		items:1,
		dots:false,
		autoHeight:true,
		autoplay: true,
		smartSpeed:800,
		autoplayHoverPause:true,
		navText: [
			"<i class='bx bx-chevrons-left'></i>",
			"<i class='bx bx-chevrons-right'></i>"
		]
	});

	/*====================
	Price Range Slider JS
	======================*/
	$(".js-range-of-price").ionRangeSlider({
		type: "double",
		drag_interval: true,
		min_interval: null,
		max_interval: null,
	});

	/*====================
	Popup Image JS
	======================*/
	$('.popup-btn').magnificPopup({
		type: 'image',
		gallery:{
			enabled:true
		}
	});

	/*====================
	Preloader JS
	======================*/
	$(window).on('load', function() {
		$('.preloader').fadeOut();
	});

	/*====================
	Popup Video JS
	======================*/
	$('.popup-youtube').magnificPopup({
		disableOn: 320,
		type: 'iframe',
		mainClass: 'mfp-fade',
		removalDelay: 160,
		preloader: false,
		fixedContentPos: false
	});
	
	/*====================
	Nice Select JS
	======================*/
	$('select').niceSelect();

	/*====================
	Odometer JS
	======================*/
	$('.odometer').appear(function(e) {
		var odo = $(".odometer");
		odo.each(function() {
			var countNumber = $(this).attr("data-count");
			$(this).html(countNumber);
		});
	});

	/*====================
	Header Sticky JS
	======================*/
	$(window).on('scroll', function() {
		if ($(this).scrollTop() >150){  
			$('.navbar-area').addClass("is-sticky");
		}
		else{
			$('.navbar-area').removeClass("is-sticky");
		}
	});

	/*====================
	FAQ Accordion JS
	======================*/
	$('.accordion').find('.accordion-title').on('click', function(){
		// Adds Active Class
		$(this).toggleClass('active');
		// Expand or Collapse This Panel
		$(this).next().slideToggle('fast');
		// Hide The Other Panels
		$('.accordion-content').not($(this).next()).slideUp('fast');
		// Removes Active Class From Other Titles
		$('.accordion-title').not($(this)).removeClass('active');		
	});

	/*====================
	Team Slider
	======================*/
	$('.team-slider').owlCarousel({
		loop:true,
		margin:30,
		nav:false,
		mouseDrag:true,
		items:1,
		dots:true,
		autoHeight:true,
		autoplay:false,
		smartSpeed:1500,
		autoplayHoverPause:true,
		center:false,
		navText: [
			"<i class='bx bx-chevrons-left'></i>",
			"<i class='bx bx-chevrons-right'></i>"
		],
		responsive:{
			0:{
				items:1
			},
			576:{
				items:2
			},
			768:{
				items:2
			},
			992:{
				items:3
			},
			1200:{
				items:3
			}
		}
	});

	/*====================
	Testimonial Slider
	======================*/
	$('.testimonial-slider').owlCarousel({
		loop:true,
		margin:30,
		nav:true,
		mouseDrag:true,
		items:1,
		dots:false,
		autoHeight:true,
		autoplay:false,
		smartSpeed:1500,
		autoplayHoverPause:true,
		center:false,
		navText: [
			"<i class='bx bx-chevrons-left'></i>",
			"<i class='bx bx-chevrons-right'></i>"
		],
		responsive:{
			0:{
				items:1
			},
			576:{
				items:2
			},
			768:{
				items:2
			},
			992:{
				items:3
			},
			1200:{
				items:3
			}
		}
	});

	/*====================
	Blog Slider
	======================*/
	$('.blog-slider').owlCarousel({
		loop:true,
		margin:0,
		nav:false,
		mouseDrag:true,
		items:1,
		dots:true,
		autoHeight:true,
		autoplay:false,
		smartSpeed:1500,
		autoplayHoverPause:true,
		center:false,
		navText: [
			"<i class='bx bx-chevrons-left'></i>",
			"<i class='bx bx-chevrons-right'></i>"
		],
		responsive:{
			0:{
				items:1
			},
			576:{
				items:2
			},
			768:{
				items:2
			},
			992:{
				items:3
			},
			1200:{
				items:3
			}
		}
	});

	/*====================
	Flavor Slider
	======================*/
	$('.flavor-slider').owlCarousel({
		loop:true,
		margin:30,
		nav:false,
		mouseDrag:true,
		items:1,
		dots:true,
		autoHeight:true,
		autoplay:false,
		smartSpeed:1500,
		autoplayHoverPause:true,
		center:false,
		navText: [
			"<i class='bx bx-chevrons-left'></i>",
			"<i class='bx bx-chevrons-right'></i>"
		],
		responsive:{
			0:{
				items:1
			},
			576:{
				items:2
			},
			768:{
				items:2
			},
			992:{
				items:3
			},
			1200:{
				items:3
			}
		}
	});

	/*====================
	Product Slider
	======================*/
	$('.product-slider').owlCarousel({
		loop:true,
		margin:30,
		nav:false,
		mouseDrag:true,
		items:1,
		dots:true,
		autoHeight:true,
		autoplay:false,
		smartSpeed:1500,
		autoplayHoverPause:true,
		center:false,
		navText: [
			"<i class='bx bx-chevrons-left'></i>",
			"<i class='bx bx-chevrons-right'></i>"
		],
		responsive:{
			0:{
				items:1
			},
			576:{
				items:2
			},
			768:{
				items:2
			},
			992:{
				items:3
			},
			1200:{
				items:4
			}
		}
	});
	
	/*====================
	Go to Top JS
	======================*/
	$(window).on('scroll', function(){
		var scrolled = $(window).scrollTop();
		if (scrolled > 300) $('.go-top').addClass('active');
		if (scrolled < 300) $('.go-top').removeClass('active');
	});  

	/*====================
	Click Event JS
	======================*/
	$('.go-top').on('click', function() {
		$("html, body").animate({ scrollTop: "0" },  500);
	});

	/*====================
	Count Time JS
	======================*/
	function makeTimer() {
		var endTime = new Date("november  30, 2022 17:00:00 PDT");			
		var endTime = (Date.parse(endTime)) / 1000;
		var now = new Date();
		var now = (Date.parse(now) / 1000);
		var timeLeft = endTime - now;
		var days = Math.floor(timeLeft / 86400); 
		var hours = Math.floor((timeLeft - (days * 86400)) / 3600);
		var minutes = Math.floor((timeLeft - (days * 86400) - (hours * 3600 )) / 60);
		var seconds = Math.floor((timeLeft - (days * 86400) - (hours * 3600) - (minutes * 60)));
		if (hours < "10") { hours = "0" + hours; }
		if (minutes < "10") { minutes = "0" + minutes; }
		if (seconds < "10") { seconds = "0" + seconds; }
		$("#days").html(days + "<span>Days</span>");
		$("#hours").html(hours + "<span>Hours</span>");
		$("#minutes").html(minutes + "<span>Minutes</span>");
		$("#seconds").html(seconds + "<span>Seconds</span>");
	}
	setInterval(function() { makeTimer(); }, 300);

	/*====================
	Animation JS
	======================*/
	new WOW().init();

	/*====================
	Input Plus & Minus Number JS
	======================*/
	$('.input-counter').each(function() {
		var spinner = jQuery(this),
		input = spinner.find('input[type="text"]'),
		btnUp = spinner.find('.plus-btn'),
		btnDown = spinner.find('.minus-btn'),
		min = input.attr('min'),
		max = input.attr('max');
		
		btnUp.on('click', function() {
			var oldValue = parseFloat(input.val());
			if (oldValue >= max) {
				var newVal = oldValue;
			} else {
				var newVal = oldValue + 1;
			}
			spinner.find("input").val(newVal);
			spinner.find("input").trigger("change");
		});
		btnDown.on('click', function() {
			var oldValue = parseFloat(input.val());
			if (oldValue <= min) {
				var newVal = oldValue;
			} else {
				var newVal = oldValue - 1;
			}
			spinner.find("input").val(newVal);
			spinner.find("input").trigger("change");
		});
	});

})(jQuery);
