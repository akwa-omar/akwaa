(function ($) {
    "use strict";
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });
    
    
    // Skills
    $('.skills').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
})(jQuery);



	
	/*-------------------------------------*/
document.addEventListener('DOMContentLoaded', function() {
            const textContainer = document.querySelector('.text-container');
            const texts = document.querySelectorAll('.text');
            let currentIndex = 0;
            
            function startAnimation() {
                // إزالة الفئة النشطة من جميع النصوص
                texts.forEach(text => text.classList.remove('active'));
                
                // إضافة الفئة النشطة للنص الحالي
                texts[currentIndex].classList.add('active');
                
                // عند انتهاء الرسوم المتحركة
                texts[currentIndex].addEventListener('animationend', () => {
                    texts[currentIndex].classList.remove('active');
                    texts[currentIndex].style.opacity = '0';
                    
                    // الانتقال إلى النص التالي
                    currentIndex = (currentIndex + 1) % texts.length;
                    
                    // إعادة تشغيل الرسوم المتحركة بعد تأخير قصير
                    setTimeout(startAnimation, 0);
                }, {once: true});
            }
            
            // بدء الرسوم المتحركة
            if(texts.length > 0) {
                startAnimation();
            }
        });
/*-------------------------------------*/


document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelectorAll('.slide');
            const indicatorsContainer = document.getElementById('indicators');
            let currentSlide = 0;
            
            // إنشاء المؤشرات
            slides.forEach((_, index) => {
                const indicator = document.createElement('div');
                indicator.classList.add('indicator');
                if (index === 2) indicator.classList.add('active');
                indicator.addEventListener('click', () => goToSlide(index));
                indicatorsContainer.appendChild(indicator);
            });
            
            // الانتقال إلى شريحة محددة
            function goToSlide(index) {
                slides[currentSlide].classList.remove('active');
                document.querySelectorAll('.indicator')[currentSlide].classList.remove('active');
                
                currentSlide = index;
                
                slides[currentSlide].classList.add('active');
                document.querySelectorAll('.indicator')[currentSlide].classList.add('active');
            }
            
            // التبديل التلقائي بين الشرائح
            function nextSlide() {
                let next = currentSlide + 1;
                if (next >= slides.length) next = 0;
                goToSlide(next);
            }
            
            // تبديل الشرائح كل 5 ثوانٍ
            setInterval(nextSlide, 30000);
        });


/*---------------------------*/
  // إضافة تأثير سلس للتمرير
            $(document).ready(function() {
                $('.dropdown-menu a').on('click', function(e) {
                    if (this.hash !== "") {
                        e.preventDefault();
                        
                        const hash = this.hash;
                        
                        $('html, body').animate({
                            scrollTop: $(hash).offset().top - 80
                        }, 800, function(){
                            window.location.hash = hash;
                        });
                    }
                });
            });

/*-----------------------------------------------------*/

  // Add scroll animation
            document.addEventListener('DOMContentLoaded', function() {
                const fadeElements = document.querySelectorAll('.fade-in');
                
                const fadeInOnScroll = function() {
                    fadeElements.forEach(element => {
                        const elementTop = element.getBoundingClientRect().top;
                        const elementVisible = 150;
                        
                        if (elementTop < window.innerHeight - elementVisible) {
                            element.style.opacity = '1';
                            element.style.transform = 'translateY(0)';
                        }
                    });
                };
                
                // Initialize elements
                fadeElements.forEach(element => {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(30px)';
                    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                });
                
                // Check on load
                fadeInOnScroll();
                
                // Check on scroll
                window.addEventListener('scroll', fadeInOnScroll);
            });

/*------------------------*/
 // نسخ النص إلى الحافظة
        document.querySelectorAll('.copy-btn').forEach(button => {
            button.addEventListener('click', function() {
                const targetId = this.getAttribute('data-target');
                const textToCopy = document.getElementById(targetId).textContent;
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // إظهار الإشعار
                    const notification = document.getElementById('notification');
                    notification.textContent = 'تم نسخ النص بنجاح!';
                    notification.classList.add('show');
                    
                    // تغيير لون الزر مؤقتًا
                    this.classList.add('copied');
                    const originalText = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> تم النسخ';
                    
                    setTimeout(() => {
                        notification.classList.remove('show');
                        this.classList.remove('copied');
                        this.innerHTML = originalText;
                    }, 2000);
                });
            });
        });
        
        // معالجة نموذج الاتصال
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // في التطبيق الحقيقي، هنا سيتم إرسال البيانات إلى الخادم
            const notification = document.getElementById('notification');
            notification.textContent = 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.';
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
                this.reset();
            }, 3000);
        });
        
        // تأثيرات إضافية للصفحة
        document.addEventListener('DOMContentLoaded', function() {
            // إضافة تأثيرات ظهور عند التمرير
            const infoItems = document.querySelectorAll('.info-item');
            infoItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(20px)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 200);
            });
            
            const form = document.querySelector('.contact-form');
            form.style.opacity = '0';
            setTimeout(() => {
                form.style.transition = 'opacity 0.5s ease';
                form.style.opacity = '1';
            }, 600);
        });
