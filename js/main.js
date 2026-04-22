/*  ---------------------------------------------------
    Templater Name: Aesthetic
    Description: Aesthetic medical template
    Author: Colorib
    Author URI: https://colorlib.com/
    Version: 1.0
    Created: Colorib
---------------------------------------------------------  */

'use strict';

(function ($) {

    var mobileBreakpoint = 991;
    var $body = $('body');
    var preloaderSeenKey = 'ekashaPreloaderSeen';
    var hasSeenPreloader = sessionStorage.getItem(preloaderSeenKey) === '1';

    if (hasSeenPreloader) {
        $('#preloder').remove();
    }

    /*------------------
        Preloader
    --------------------*/
    $(window).on('load', function () {
        if (!hasSeenPreloader) {
            $(".loader").fadeOut();
            $("#preloder").delay(220).fadeOut("slow", function () {
                $(this).remove();
            });
            sessionStorage.setItem(preloaderSeenKey, '1');
        }

        //Masonary
        $('.gallery__container').masonry({
            columnWidth: '.grid-sizer',
            itemSelector: '.gc__item',
            gutter: 20
        });
    });


    /*------------------
        Background Set
    --------------------*/
    $('.set-bg').each(function () {
        var bg = $(this).data('setbg');
        $(this).css('background-image', 'url(' + bg + ')');
    });

    //Canvas Menu
    function openMobileMenu() {
        $(".offcanvas-menu-wrapper").addClass("active");
        $(".offcanvas-menu-overlay").addClass("active");
        $body.addClass('offcanvas-menu-open');
        $(".canvas__open").attr('aria-expanded', 'true');
    }

    function closeMobileMenu() {
        $(".offcanvas-menu-wrapper").removeClass("active");
        $(".offcanvas-menu-overlay").removeClass("active");
        $body.removeClass('offcanvas-menu-open');
        $(".canvas__open").attr('aria-expanded', 'false');
    }

    $(document).on('click', '.canvas__open', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openMobileMenu();
    });

    $(document).on('click', '.offcanvas-menu-overlay, .offcanvas__close', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
    });

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });

    $(window).on('resize', function () {
        if (window.innerWidth > mobileBreakpoint) {
            closeMobileMenu();
        }
    });

    /*------------------
        Accordin Active
    --------------------*/
    $('.collapse').on('shown.bs.collapse', function () {
        $(this).prev().addClass('active');
    });

    $('.collapse').on('hidden.bs.collapse', function () {
        $(this).prev().removeClass('active');
    });

    /*------------------
		Navigation
	--------------------*/
    if ($.fn.slicknav && $(".header__menu").length && !$("#mobile-menu-wrap .slicknav_menu").length) {
        $(".header__menu").slicknav({
            prependTo: '#mobile-menu-wrap',
            allowParentLinks: true,
            label: '',
            'closedSymbol': '<i class="fa fa-angle-right"></i>',
            'openedSymbol': '<i class="fa fa-angle-up"></i>'
        });
    }

    $(document).on('click', '.offcanvas__logo a, .offcanvas__btn a, #mobile-menu-wrap a', function () {
        closeMobileMenu();
    });

    /*--------------------------
        Active Menu By Page
    ----------------------------*/
    var currentPage = window.location.pathname.split('/').pop().toLowerCase();
    if (!currentPage) {
        currentPage = 'index.html';
    }

    var $topMenuItems = $(".header__menu > ul > li");
    $topMenuItems.removeClass('active');

    var isMatched = false;
    $(".header__menu a").each(function () {
        var href = $(this).attr('href');

        if (!href || href === '#' || isMatched) {
            return;
        }

        var normalizedHref = href.split('?')[0].split('#')[0].replace('./', '').toLowerCase();

        if (normalizedHref === currentPage) {
            var $matchedLi = $(this).closest('li');
            $matchedLi.addClass('active');

            if ($matchedLi.closest('.dropdown').length) {
                $matchedLi.closest('ul').closest('li').addClass('active');
            }

            isMatched = true;
        }
    });

    if (!isMatched) {
        $topMenuItems.first().addClass('active');
    }

    /*--------------------------
        WhatsApp CTA Links
    ----------------------------*/
    function initWhatsAppLinks() {
        var whatsappNumber = '919990015415';
        var pageName = (document.title || '').split('|')[0].trim();
        var pageUrl = window.location.href.split('#')[0];
        var message = 'Hi Ekasha Clinic, I want to book an appointment.';

        if (pageName) {
            message += ' Page: ' + pageName + '.';
        }

        message += ' URL: ' + pageUrl;

        var encodedMessage = encodeURIComponent(message);
        $('a[href*="wa.me/"], a[href*="api.whatsapp.com/send"]').each(function () {
            $(this)
                .attr('href', 'https://wa.me/' + whatsappNumber + '?text=' + encodedMessage)
                .attr('target', '_blank')
                .attr('rel', 'noopener noreferrer');
        });
    }

    /*--------------------------
        Custom CAPTCHA
    ----------------------------*/
    function generateCaptchaCode(len) {
        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var code = '';
        for (var i = 0; i < len; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    function drawCaptcha(canvas) {
        var w = canvas.width;
        var h = canvas.height;
        var charCount = w <= 130 ? 4 : 5;
        var code = generateCaptchaCode(charCount);
        canvas.setAttribute('data-captcha', code);
        var ctx = canvas.getContext('2d');

        // Background
        ctx.fillStyle = '#1a3a40';
        ctx.fillRect(0, 0, w, h);

        // Noise lines
        for (var i = 0; i < 5; i++) {
            ctx.strokeStyle = 'rgba(255,255,255,' + (Math.random() * 0.15 + 0.05) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(Math.random() * w, Math.random() * h);
            ctx.lineTo(Math.random() * w, Math.random() * h);
            ctx.stroke();
        }

        // Noise dots
        for (var j = 0; j < 30; j++) {
            ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.25 + 0.05) + ')';
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw each character with slight random rotation and position
        var spacing = Math.floor((w - 20) / charCount);
        var startX = 12;
        var colors = ['#7ae6fc', '#ffffff', '#3ac5e8', '#a8f0ff', '#e0f9ff'];
        for (var k = 0; k < code.length; k++) {
            ctx.save();
            var x = startX + k * spacing;
            var y = h / 2 + (Math.random() * 8 - 4);
            var angle = (Math.random() - 0.5) * 0.35;
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.font = 'bold ' + (20 + Math.floor(Math.random() * 4)) + 'px monospace';
            ctx.fillStyle = colors[k % colors.length];
            ctx.textBaseline = 'middle';
            ctx.fillText(code[k], 0, 0);
            ctx.restore();
        }

        return code;
    }

    // Initialize all CAPTCHA canvases on page
    function initAllCaptchas() {
        $('.captcha-canvas').each(function () {
            drawCaptcha(this);
        });
    }

    initAllCaptchas();

    // Refresh button handler
    $(document).on('click', '.captcha-refresh', function () {
        var canvas = $(this).closest('.captcha-box').find('.captcha-canvas')[0];
        if (canvas) {
            drawCaptcha(canvas);
            $(this).closest('.captcha-box').find('.captcha-input').val('').removeClass('captcha-error');
        }
    });

    /*--------------------------
        Mobile No: digits only + live 10-digit hint
    ----------------------------*/
    $(document).on('input', 'input[placeholder="Mobile No"]', function () {
        this.value = this.value.replace(/\D/g, '').slice(0, 10);
    });

    $(document).on('keyup', 'input[placeholder="Mobile No"]', function () {
        var len = this.value.length;
        var $hint = $(this).next('.mobile-hint');
        if (!$hint.length) {
            $hint = $('<span class="mobile-hint"></span>');
            $(this).after($hint);
        }
        if (len > 0 && len < 10) {
            $hint.text('Enter 10 digits (' + (10 - len) + ' remaining)').show();
        } else if (len === 10) {
            $hint.text('').hide();
        } else {
            $hint.text('').hide();
        }
    });

    function initWhatsAppFormSubmissions() {
        var whatsappNumber = '919990015415';
        var pageName = (document.title || '').split('|')[0].trim();

        function selectedText($select) {
            if (!$select.length) {
                return '';
            }

            var text = ($select.find('option:selected').text() || '').trim();
            if (!text || text.toLowerCase() === 'type of service') {
                return '';
            }

            return text;
        }

        function openWhatsApp(lines) {
            var finalLines = lines.filter(function (line) {
                return !!line;
            });

            if (!finalLines.length) {
                alert('Please fill at least one detail before sending.');
                return;
            }

            var message = encodeURIComponent(finalLines.join('\n'));
            var url = 'https://wa.me/' + whatsappNumber + '?text=' + message;
            window.open(url, '_blank', 'noopener');
        }

        $('.consultation__form form, .services__appoinment form, .contact__form form, .blog__details__comment form').on('submit', function (e) {
            e.preventDefault();

            var $form = $(this);

            // Required field validation
            var name = ($form.find('input[placeholder="Name"]').val() || '').trim();
            var mobile = ($form.find('input[placeholder="Mobile No"]').val() || '').trim();
            var email = ($form.find('input[placeholder="Email"]').val() || '').trim();
            var date = ($form.find('input[placeholder="Date"]').val() || '').trim();
            var service = selectedText($form.find('select'));
            var note = ($form.find('textarea[placeholder="Message"]').val() || $form.find('textarea[placeholder="Comment"]').val() || '').trim();

            // Check required fields based on which fields exist in this form
            var missingFields = [];
            if ($form.find('input[placeholder="Name"]').length && !name) missingFields.push('Name');
            if ($form.find('input[placeholder="Mobile No"]').length && !mobile) missingFields.push('Mobile No');
            if ($form.find('input[placeholder="Email"]').length && !email) missingFields.push('Email');
            if ($form.find('input[placeholder="Date"]').length && !date) missingFields.push('Date');
            if ($form.find('select').length && !service) missingFields.push('Service');
            if ($form.find('textarea').length && !note) missingFields.push('Message');

            if (missingFields.length) {
                alert('Please fill in: ' + missingFields.join(', '));
                return;
            }

            // Mobile number: exactly 10 digits
            if (mobile && !/^\d{10}$/.test(mobile)) {
                alert('Please enter a valid 10-digit mobile number.');
                $form.find('input[placeholder="Mobile No"]').focus();
                return;
            }

            // Date: must not be in the past
            if (date) {
                var today = new Date();
                today.setHours(0, 0, 0, 0);
                var parts = date.split('/');
                var selectedDate;
                if (parts.length === 3) {
                    selectedDate = new Date(parts[2], parts[0] - 1, parts[1]);
                } else {
                    selectedDate = new Date(date);
                }
                if (selectedDate < today) {
                    alert('Please select today or a future date.');
                    $form.find('input[placeholder="Date"]').focus();
                    return;
                }
            }

            // CAPTCHA validation
            var $captchaBox = $form.find('.captcha-box');
            if ($captchaBox.length) {
                var canvas = $captchaBox.find('.captcha-canvas')[0];
                var $input = $captchaBox.find('.captcha-input');
                var expected = (canvas.getAttribute('data-captcha') || '').toUpperCase();
                var entered = ($input.val() || '').trim().toUpperCase();

                if (!entered || entered !== expected) {
                    $input.addClass('captcha-error');
                    alert('CAPTCHA code does not match. Please try again.');
                    drawCaptcha(canvas);
                    $input.val('');
                    return;
                }
                $input.removeClass('captcha-error');
            }

            var lines = [
                'Hi Ekasha Clinic,',
                'I want to book an appointment.',
                pageName ? ('Page: ' + pageName) : '',
                name ? ('Name: ' + name) : '',
                mobile ? ('Mobile: ' + mobile) : '',
                email ? ('Email: ' + email) : '',
                date ? ('Preferred Date: ' + date) : '',
                service ? ('Service: ' + service) : '',
                note ? ('Message: ' + note) : ''
            ];

            openWhatsApp(lines);

            // Reset CAPTCHA after successful submit
            if ($captchaBox.length) {
                drawCaptcha($captchaBox.find('.captcha-canvas')[0]);
                $captchaBox.find('.captcha-input').val('');
            }
        });
    }

    initWhatsAppLinks();
    initWhatsAppFormSubmissions();

    /*--------------------------
        Header Scroll State
    ----------------------------*/
    var $header = $('.header');
    function updateHeaderScrollState() {
        if (!$header.length) {
            return;
        }

        if (window.innerWidth > 991 && window.pageYOffset > 24) {
            $header.addClass('is-scrolled');
        } else {
            $header.removeClass('is-scrolled');
        }
    }

    updateHeaderScrollState();
    $(window).on('scroll resize', updateHeaderScrollState);

    /*--------------------------
        Scroll Reveal
    ----------------------------*/
    function initScrollReveal() {
        var selectors = [
            '.hero .row > div',
            '.breadcrumb-option .row > div',
            '.consultation .row > div',
            '.services .row > div',
            '.services-page .row > div',
            '.about .row > div',
            '.chooseus .row > div',
            '.team .row > div',
            '.gallery .section-title',
            '.blog .row > div',
            '.pricing .row > div',
            '.contact .row > div',
            '.doctor .row > div',
            '.google-reviews .container > *',
            '.footer__top .row > div',
            '.footer > .container > .row > div'
        ];

        var elements = document.querySelectorAll(selectors.join(','));
        if (!elements.length) {
            return;
        }

        elements.forEach(function (element, index) {
            if (element.classList.contains('scroll-reveal')) {
                return;
            }

            element.classList.add('scroll-reveal');

            if (index % 3 === 0) {
                element.classList.add('scroll-reveal--left');
            } else if (index % 3 === 1) {
                element.classList.add('scroll-reveal--zoom');
            } else {
                element.classList.add('scroll-reveal--right');
            }

            element.style.transitionDelay = Math.min((index % 4) * 0.08, 0.24) + 's';
        });

        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            elements.forEach(function (element) {
                element.classList.add('is-visible');
            });
            return;
        }

        if (!('IntersectionObserver' in window)) {
            elements.forEach(function (element) {
                element.classList.add('is-visible');
            });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        }, {
            threshold: 0.18,
            rootMargin: '0px 0px -8% 0px'
        });

        elements.forEach(function (element) {
            observer.observe(element);
        });
    }

    initScrollReveal();

    /*--------------------------
        Scroll To Top
    ----------------------------*/
    var $scrollTopButton = $('.scroll-top');

    function updateScrollTopButton() {
        if (!$scrollTopButton.length) {
            return;
        }

        if (window.pageYOffset > 280) {
            $scrollTopButton.addClass('is-visible');
        } else {
            $scrollTopButton.removeClass('is-visible');
        }
    }

    $(document).on('click', '.scroll-top', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });

    updateScrollTopButton();
    $(window).on('scroll resize', updateScrollTopButton);

    /*--------------------------
        Testimonial Slider
    ----------------------------*/
    $(".testimonial__slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 2,
        dots: true,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true,
        responsive: {
            768: {
                items: 2,
            },
            0: {
                items: 1,
            }
        }
    });

    /*--------------------------
        Services Image Slider
    ----------------------------*/
    $(".services__slider").owlCarousel({
        loop: true,
        center: true,
        margin: 20,
        nav: true,
        dots: false,
        smartSpeed: 560,
        autoplay: true,
        autoplayTimeout: 2600,
        navText: ['<span>&lsaquo;</span>', '<span>&rsaquo;</span>'],
        responsive: {
            0: {
                items: 1,
                margin: 10
            },
            768: {
                items: 3,
                margin: 16
            },
            1200: {
                items: 5,
                margin: 20
            }
        }
    });

    $('.services__slider').on('click', '.services__slide', function () {
        var serviceKey = $(this).data('service');
        if (serviceKey) {
            window.location.href = 'services.html?service=' + serviceKey;
        }
    });

    /*--------------------------
        Google Reviews Slider
    ----------------------------*/
    $(".google-reviews__slider").owlCarousel({
        loop: true,
        margin: 10,
        nav: true,
        dots: false,
        smartSpeed: 700,
        autoplay: true,
        autoplayTimeout: 3500,
        navText: ['<span>&lsaquo;</span>', '<span>&rsaquo;</span>'],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            1200: {
                items: 4
            }
        }
    });

    /*--------------------------
        Services Page Interactive
    ----------------------------*/
    var serviceData = {
        skin: {
            category: 'Skin treatment',
            title: 'Acne Care Program',
            image: 'img/services/1.png',
            alt: 'Acne care treatment',
            summary: 'Personalized acne and oily-skin correction plan with doctor consultation, skin analysis, and targeted procedures to calm active breakouts.',
            description: 'Our acne care focuses on reducing inflammation, controlling oil, and improving skin texture with safe protocols suitable for sensitive skin.',
            children: [
                'Acne',
                'Allergies, Herpes Zoster',
                'White patches, itching, eczema',
                'Psoriasis, eczema'
            ],
            benefits: [
                'Controls active acne and redness',
                'Targets acne marks and uneven texture',
                'Supports long-term skin balance',
                'Customized for your skin type'
            ]
        },
        hair: {
            category: 'Hair treatment',
            title: 'Hair Fall Control Therapy',
            image: 'img/services/2.png',
            alt: 'Hair treatment consultation',
            summary: 'Comprehensive treatment plan for hair fall, thinning, and weak roots with scalp analysis and targeted therapy.',
            description: 'Includes hair strengthening solutions with recommended options such as PRP or meso sessions based on your scalp condition.',
            children: [
                'Hair fall treatment',
                'Hair regrowth treatment',
                'PRP / Meso treatment',
                'Hair transplant guidance',
                'Dandruff treatment'
            ],
            benefits: [
                'Reduces excessive hair shedding',
                'Improves root strength and scalp health',
                'Supports healthier, thicker regrowth',
                'Non-surgical and medically guided'
            ]
        },
        chemical: {
            category: 'Chemical peeling',
            title: 'Skin Renewal Peel',
            image: 'img/services/3.png',
            alt: 'Chemical peeling treatment',
            summary: 'Advanced peeling session that helps remove dull skin, improve texture, and reveal fresher and brighter skin.',
            description: 'Customized peel strength is selected based on skin type and concern to safely treat acne marks, pigmentation, and tanning.',
            children: [
                'Remove pimples and acne marks',
                'Remove blemishes and dark spots',
                'Reduce fine wrinkles',
                'Improve dull skin tone',
                'Reduce tanning and pigmentation'
            ],
            benefits: [
                'Removes tan and dull outer layer',
                'Helps fade dark spots and marks',
                'Improves smoothness and clarity',
                'Boosts natural skin glow'
            ]
        },
        bbglow: {
            category: 'BB glow treatment',
            title: 'Instant Glow Infusion',
            image: 'img/services/4.png',
            alt: 'BB glow skin treatment',
            summary: 'A glow-focused facial infusion to improve brightness, hydration, and overall skin appearance.',
            description: 'This treatment provides a polished, dewy look and works well for events, shoots, and regular glow maintenance.',
            children: [
                'Semi-permanent glow enhancement'
            ],
            benefits: [
                'Gives immediate radiant finish',
                'Supports even-looking tone',
                'Hydrates tired and dry skin',
                'Minimal downtime'
            ]
        },
        laser: {
            category: 'Laser treatment',
            title: 'Laser Hair Reduction',
            image: 'img/services/5.png',
            alt: 'Laser hair reduction session',
            summary: 'Safe and effective laser sessions for long-term reduction of unwanted hair on face and body.',
            description: 'Performed with modern US-FDA-approved technology under expert supervision for comfort and visible results.',
            children: [
                'Laser hair reduction',
                'Permanent unwanted hair removal',
                'US-FDA approved laser machine',
                'Safe and effective treatment'
            ],
            benefits: [
                'Long-term reduction in unwanted hair',
                'Suitable for multiple body areas',
                'Quick sessions with minimal discomfort',
                'Safe protocol with expert monitoring'
            ]
        },
        qswitch: {
            category: 'Q-Switch laser',
            title: 'Pigmentation & Spot Correction',
            image: 'img/services/6.png',
            alt: 'Q-switch laser treatment',
            summary: 'Targeted Q-switch laser sessions for pigmentation, sun spots, acne marks, and skin toning.',
            description: 'Ideal for improving uneven skin tone and reducing stubborn spots while keeping skin downtime low.',
            children: [
                'Remove pigmentation and dark spots',
                'Remove acne marks',
                'Tattoo and birthmark lightening',
                'Freckles and suntan correction',
                'Melasma support care'
            ],
            benefits: [
                'Helps reduce pigmentation patches',
                'Improves acne marks and freckles',
                'Supports brighter and clearer tone',
                'Can also assist in tattoo lightening'
            ]
        },
        microderm: {
            category: 'Micro dermabrasion',
            title: 'Skin Polishing Therapy',
            image: 'img/services/7.png',
            alt: 'Micro dermabrasion skin polishing',
            summary: 'Gentle exfoliation treatment that removes dead cells and revives dull, rough skin texture.',
            description: 'Suitable for regular skin maintenance to keep skin smooth, fresh, and visibly healthier.',
            children: [
                'Skin polishing and rejuvenation',
                'Deep cleaning for fresh skin'
            ],
            benefits: [
                'Refines rough skin texture',
                'Boosts smooth and polished finish',
                'Improves skincare product absorption',
                'Quick and comfortable procedure'
            ]
        },
        glutathione: {
            category: 'IV glutathione treatment',
            title: 'Skin Brightening Drip',
            image: 'img/services/8.png',
            alt: 'IV glutathione skin brightening',
            summary: 'Doctor-guided IV antioxidant therapy to support brighter skin tone and healthy skin appearance.',
            description: 'A wellness-based protocol that helps with glow enhancement and overall skin vitality when combined with lifestyle care.',
            children: [
                'Fair and glowing skin support'
            ],
            benefits: [
                'Supports brighter skin appearance',
                'Provides antioxidant support',
                'Improves overall skin freshness',
                'Planned after doctor assessment'
            ]
        },
        hydra: {
            category: 'Hydra facial',
            title: 'Deep Hydration Facial',
            image: 'img/services/9.png',
            alt: 'Hydra facial therapy',
            summary: 'Multi-step deep cleansing and hydration facial for instant freshness and smooth texture.',
            description: 'Perfect for sensitive, dehydrated, and tired skin that needs immediate hydration and glow restoration.',
            children: [
                'Suitable for sensitive skin',
                'Deep skin cleansing',
                'Intense skin hydration'
            ],
            benefits: [
                'Deep pore cleansing and extraction',
                'Intense hydration and nourishment',
                'Helps improve softness and glow',
                'Suitable before special events'
            ]
        },
        rf: {
            category: 'RF cautery',
            title: 'Mole & Wart Removal',
            image: 'img/services/10.png',
            alt: 'RF cautery procedure',
            summary: 'Precision RF cautery treatment for removing unwanted skin growths such as tags, warts, and selected moles.',
            description: 'Performed with controlled energy for clean removal, low bleeding, and better healing response.',
            children: [
                'Wart removal',
                'Removal of unwanted skin growth',
                'Mole and tag removal'
            ],
            benefits: [
                'Targets warts and skin tags effectively',
                'Quick in-clinic procedure',
                'Controlled and precise treatment area',
                'Minimal recovery time in most cases'
            ]
        },
        microneedling: {
            category: 'Micro needling',
            title: 'Collagen Boost Therapy',
            image: 'img/services/11.png',
            alt: 'Micro needling collagen therapy',
            summary: 'Collagen induction procedure to improve acne scars, enlarged pores, and uneven skin texture.',
            description: 'By triggering natural collagen response, this treatment gradually improves firmness and overall skin quality.',
            children: [
                'Remove acne scars',
                'Improve skin texture',
                'Reduce wrinkles',
                'Overall skin rejuvenation'
            ],
            benefits: [
                'Helps reduce acne scar visibility',
                'Improves pores and texture',
                'Supports collagen regeneration',
                'Enhances skin firmness over time'
            ]
        },
        carbon: {
            category: 'Carbon/Hollywood facial',
            title: 'Instant Camera-Ready Glow',
            image: 'img/services/12.png',
            alt: 'Carbon facial treatment',
            summary: 'Laser-assisted carbon facial designed to deeply cleanse skin, reduce oiliness, and give immediate glow.',
            description: 'A popular pre-event treatment for smoother appearance, clearer pores, and a brighter finish.',
            children: [
                'Remove dark spots',
                'Reduce pigmentation',
                'Instant glow enhancement',
                'Reduce excess oiliness'
            ],
            benefits: [
                'Gives instant visible glow',
                'Helps with oily and acne-prone skin',
                'Refines pores and removes impurities',
                'Ideal for party and wedding prep'
            ]
        }
    };

    var renderService = function (key) {
        var selected = serviceData[key];

        if (!selected) {
            return;
        }

        $('#serviceCategory').text(selected.category);
        $('#serviceTitle').text(selected.title);
        $('#serviceSummary').text(selected.summary);
        $('#serviceDescription').text(selected.description);
        var serviceImage = $('#serviceMainImage');
        serviceImage.stop(true, true).fadeTo(120, 0.25, function () {
            serviceImage.attr('src', selected.image + '?v=' + key).attr('alt', selected.alt).fadeTo(220, 1);
        });

        var childMarkup = '';
        $.each(selected.children, function (_, item) {
            childMarkup += '<li><i class="fa fa-check-circle"></i> ' + item + '</li>';
        });
        $('#serviceChildren').html(childMarkup);

        var featureMarkup = '';
        $.each(selected.benefits, function (_, item) {
            featureMarkup += '<li><i class="fa fa-check-circle"></i> ' + item + '</li>';
        });
        $('#serviceBenefits').html(featureMarkup);
    };

    $('.service-select').on('click', function () {
        var key = $(this).data('service');
        $('.service-select').removeClass('active');
        $(this).addClass('active');
        renderService(key);
    });

    if ($('.service-select').length) {
        var params = new URLSearchParams(window.location.search);
        var selectedFromUrl = params.get('service');

        if (selectedFromUrl && serviceData[selectedFromUrl]) {
            $('.service-select').removeClass('active');
            var $target = $('.service-select[data-service="' + selectedFromUrl + '"]').addClass('active');
            renderService(selectedFromUrl);
            setTimeout(function () {
                var el = $target[0];
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } else {
            renderService($('.service-select.active').data('service'));
        }
    }
    
    /*------------------
		Magnific
	--------------------*/
    $('.video-popup').magnificPopup({
        type: 'iframe'
    });

    $('.video-popup-inline').magnificPopup({
        type: 'inline',
        midClick: true,
        callbacks: {
            open: function () {
                var popupVideo = this.content.find('video')[0];
                if (popupVideo) {
                    popupVideo.currentTime = 0;
                    popupVideo.play();
                }
            },
            close: function () {
                var popupVideo = this.content.find('video')[0];
                if (popupVideo) {
                    popupVideo.pause();
                }
            }
        }
    });

    $('.image-popup').magnificPopup({
        type: 'image'
    });

    /*-------------------
		Nice Select
	--------------------- */
    $("select").niceSelect();

    /*-------------------
		Datepicker
	--------------------- */
    $(".datepicker").datepicker({
        minDate: 0,
        dateFormat: 'mm/dd/yy',
        showAnim: 'fadeIn',
        changeMonth: true,
        changeYear: true,
        yearRange: '0:+1',
        beforeShow: function (input, inst) {
            setTimeout(function () {
                inst.dpDiv.addClass('ekasha-datepicker');
            }, 0);
        }
    });

})(jQuery);