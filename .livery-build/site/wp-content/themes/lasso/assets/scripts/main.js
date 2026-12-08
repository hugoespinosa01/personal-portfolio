document.addEventListener('DOMContentLoaded', function() {

    drawBlur();    

    document.getElementById('btnMenuMobile').addEventListener('click', (e) => {
        document.body.classList.toggle('blocked');
        if (document.getElementById('site-navigation').classList.contains('searching')) {
            setTimeout(function(){
                document.getElementById('site-navigation').classList.remove('searching');
                document.getElementById('s').value = '';
            }, 500);
        }
    });

    document.getElementById('s').addEventListener('click', (e) => {
        document.getElementById('site-navigation').classList.add('searching');
    });

    document.getElementById('searchEmpty').addEventListener('click', (e) => {
        document.getElementById('s').value = '';
    });

    document.querySelectorAll('.site-header .searcher a')[0].addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('site-navigation').classList.add('searching');
        document.body.classList.add('blocked');
    });

    document.getElementById('searchClose').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('site-navigation').classList.remove('searching');
        document.getElementById('s').value = '';
        document.body.classList.remove('blocked');
    });

    document.querySelectorAll('.letter').forEach((item, index) => {
        
        let prev = item.querySelectorAll('.button-prev')[0];
        let next = item.querySelectorAll('.button-next')[0];

        if (document.querySelectorAll('.letter')[index-1]){
            let prevId = document.querySelectorAll('.letter')[index-1].querySelectorAll('.modal')[0].id;
            prev.setAttribute('data-modal', prevId);
        } else {
            prev.classList.add('disabled');
        }

        if (document.querySelectorAll('.letter')[index+1]){
            let nextId = document.querySelectorAll('.letter')[index+1].querySelectorAll('.modal')[0].id;
            next.setAttribute('data-modal', nextId);
        } else {
            next.classList.add('disabled');
        }

    });

    document.querySelectorAll('.letter .item').forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            e.currentTarget.parentNode.classList.add('active');
            e.currentTarget.parentNode.parentNode.style.zIndex = '100003';
            document.body.classList.add('modal-opened');
        });
    });

    document.querySelectorAll('.letter .button-close').forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            let letters = e.currentTarget.parentNode.parentNode.parentNode;
            let letter = e.currentTarget.parentNode.parentNode;
            letter.classList.remove('active');
            setTimeout(function(){
                letters.style.zIndex = '1';
            }, 500);
            document.body.classList.remove('modal-opened');
        });
    });
    
    document.querySelectorAll('.letter .button-next, .letter .button-prev').forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            e.currentTarget.parentNode.parentNode.classList.remove('active');
            document.getElementById(e.currentTarget.getAttribute('data-modal')).previousElementSibling.click();
        });
    });

    document.querySelectorAll('.publications .button-more').forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            e.currentTarget.parentNode.classList.toggle('active');
        });
    });

    document.querySelectorAll('.publications').forEach((item) => {
        stayFixed(item, false);
    });

    // document.querySelectorAll('.publication').forEach((item) => {
    //     stayFixed(item, true);
    // });

    document.querySelectorAll('a[data-nav]').forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            let id = e.currentTarget.getAttribute('data-nav');
            var element = document.getElementById(id);
            var offset = (e.currentTarget.parentNode.parentNode.parentNode.classList.contains('publications')) ? 150 : 100;
            var elementPosition = element.getBoundingClientRect().top;
            var offsetPosition = elementPosition + window.pageYOffset - offset;
          
            window.scrollTo({
                 top: offsetPosition,
                 behavior: "smooth"
            });

        });
    });

    jQuery('.hero .swiper').each(function(index) {
        var heroSwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: 0,
            slidesPerView: 1.1,
            slidesOffsetAfter: 10,
            slidesOffsetBefore: 10,
            autoHeight: false,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            speed: 1000,
            loop: true,
            navigation: {
                nextEl: jQuery('.hero .swiper-button-next')[index],
                prevEl: jQuery('.hero .swiper-button-prev')[index],
            },
            pagination: {
                el: jQuery('.hero .swiper-pagination')[index],
                clickable: true,
                renderBullet: function (index, className) {
                    let number = index + 1;
                    if (number < 10) {
                        number = '0'+number;
                    }
                    return '<span class="' + className + '">' + number + "</span>";
                },
            },
            breakpoints: {
                600: {
                    slidesPerView: 1.25,
                },
                1376: {
                    slidesPerView: 2.25,
                    slidesOffsetBefore: 0,
                },
            },
        });
    });

    jQuery('.gallery .swiper').each(function(index) {
        var gallerySwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: 27,
            slidesPerView: 'auto',
            navigation: {
                nextEl: jQuery('.gallery .swiper-button-next')[index],
                prevEl: jQuery('.gallery .swiper-button-prev')[index],
            },
        });
    });

    jQuery('.milestones .swiper-primary').each(function(index) {
        let milestones = this;
        milestonesSwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: 20,
            slidesPerView: 1,
            speed: 1000,
            autoHeight: true,
            // effect: "fade",
            pagination: {
                el: jQuery('.milestones .swiper-controls-primary .swiper-pagination')[index],
                clickable: true,
                renderBullet: function (index, className) {
                    let year = milestones.querySelectorAll('.swiper-slide-year[data-year]')[index].getAttribute('data-year');
                    //console.log(year);
                    return '<span class="' + className + '">' + year + "</span>";
                },
            },
            // navigation: {
            //     nextEl: jQuery('.milestones .swiper-controls-primary .swiper-button-next')[index],
            //     prevEl: jQuery('.milestones .swiper-controls-primary .swiper-button-prev')[index],
            // },
            on: {
                init: function () {
                    document.querySelectorAll('.milestones .dropdown .year')[0].classList.add('active');
                    document.querySelectorAll('.milestones .dropdown .subsubmenu')[0].classList.add('active');
                    document.querySelectorAll('.milestones .dropdown .event')[0].classList.add('active');
                    document.querySelectorAll('.milestones .dropdown .submenu.has-content')[0].classList.add('selected');
                    let totalYears = document.querySelectorAll('.milestones .dropdown .year').length;
                    jQuery('.milestones')[index].classList.add('total-'+totalYears);
                },
            },
        });
        // milestonesSwiper.on('slideChange', function (a) {
        //     let year = a.slides[a.activeIndex].getAttribute('data-year');
        //     console.log(year);
        // });
    });

    jQuery('.milestones .swiper-secondary').each(function(index) {
        let milestones = this;
        milestonesSecondarySwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: 20,
            slidesPerView: 1,
            speed: 1000,
            autoHeight: true,
            pagination: {
                el: jQuery('.milestones .months .swiper-pagination')[index],
                clickable: true,
                renderBullet: function (index, className) {
                    let title = milestones.querySelectorAll('.swiper-slide[data-title]')[index].getAttribute('data-title');
                    let month = milestones.querySelectorAll('.swiper-slide[data-month]')[index].getAttribute('data-month');
                    return '<span class="' + className + '" data-month="'+month+'"><span>' + title + "</span></span>";
                },
            },
        });
    });

    if (document.getElementById('dropdownAction')) {
        document.getElementById('dropdownAction').addEventListener('click', (e) => {
            e.preventDefault();
            e.currentTarget.parentNode.classList.toggle('active');
        });
    }
    
    document.querySelectorAll('.milestones .dropdown .year').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            let _this = e.currentTarget;
            document.querySelectorAll('.milestones .dropdown .year').forEach((item) => {
                if (item == _this) {
                    item.classList.toggle('active');
                } else {
                    item.classList.remove('active');
                }
            });
        });
    });

    document.querySelectorAll('.milestones .dropdown .month').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            let _this = e.currentTarget;
            document.querySelectorAll('.milestones .dropdown .month').forEach((item) => {
                if (item == _this) {
                    item.classList.toggle('active');
                } else {
                    item.classList.remove('active');
                }
            });
        });
    });

    document.querySelectorAll('.milestones .event').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            let year = e.currentTarget.getAttribute('data-year');
            let month = e.currentTarget.getAttribute('data-month');
            let date = e.currentTarget.getAttribute('data-date');
            let title = e.currentTarget.getAttribute('data-title');
            let _this = e.currentTarget;
            let parent = e.currentTarget.closest('.submenu')
            // console.log(year, month, date, title);
            document.getElementById('dropdownAction').parentNode.classList.remove('active');

            document.querySelectorAll('.milestones .submenu').forEach((li) => {
                if (li == parent) {
                    if (!li.classList.contains('selected')){
                        li.classList.add('selected');
                    }
                } else {
                    li.classList.remove('selected')
                }
            });


            document.querySelectorAll('.milestones .event').forEach((item) => {
                if (item == _this) {
                    item.classList.add('active');
                    item.parentNode.classList.add('active');
                    document.getElementById('dropdownAction').innerText = date;
                } else {
                    item.classList.remove('active');
                    item.parentNode.classList.remove('active');
                }
            });

            document.querySelectorAll('.milestones .swiper-slide-year').forEach((slide) => {
                if (
                    slide.getAttribute('data-year') == year
                ) {
                    // console.log(slide, jQuery(slide).index(), milestonesSwiper);
                    milestonesSwiper.slideTo(jQuery(slide).index());
                }
            });

            document.querySelectorAll('.milestones .swiper-slide-event').forEach((slide) => {
                if (
                    slide.getAttribute('data-year') == year &&
                    slide.getAttribute('data-month') == month &&
                    slide.getAttribute('data-date') == date &&
                    slide.getAttribute('data-title') == title
                ) {
                    let father = slide.parentNode.parentNode.swiper;
                    // console.log(slide, father, jQuery(slide).index());
                    father.slideTo(jQuery(slide).index());
                }
            });
        });
    });

    if (document.getElementById('arrowPrev')) {
        document.getElementById('arrowPrev').addEventListener('click', (e) => {
            e.preventDefault();
            e.currentTarget.parentNode.classList.toggle('active');
            let prev;
            let current = 0;
            let total = document.querySelectorAll('.milestones .event').length;
            document.querySelectorAll('.milestones .event').forEach((link, index) => {
                if (link.classList.contains('active')){
                    current = index;
                }
            });
            if (current > 0) {
                prev = current - 1;
            } else {
                prev = total - 1;
            }
            document.querySelectorAll('.milestones .event')[prev].click();
            let parent = document.querySelectorAll('.milestones .event')[prev].parentNode.parentNode.parentNode.parentNode.parentNode.parentNode;
            document.querySelectorAll('.milestones .menu').forEach((item) => {
                if (item == parent) {
                    item.querySelectorAll('.year')[0].classList.add('active');
                } else {
                    item.querySelectorAll('.year')[0].classList.remove('active');
                }
            });
        });
    }

    if (document.getElementById('arrowNext')) {
        document.getElementById('arrowNext').addEventListener('click', (e) => {
            e.preventDefault();
            e.currentTarget.parentNode.classList.toggle('active');
            let next;
            let current = 0;
            let total = document.querySelectorAll('.milestones .event').length - 1;
            document.querySelectorAll('.milestones .event').forEach((link, index) => {
                if (link.classList.contains('active')){
                    current = index;
                }
            });
            if (current >= total) {
                next = 0;
            } else {
                next = current + 1;
            }
            document.querySelectorAll('.milestones .event')[next].click();
            let parent = document.querySelectorAll('.milestones .event')[next].parentNode.parentNode.parentNode.parentNode.parentNode.parentNode;
            document.querySelectorAll('.milestones .menu').forEach((item) => {
                if (item == parent) {
                    item.querySelectorAll('.year')[0].classList.add('active');
                } else {
                    item.querySelectorAll('.year')[0].classList.remove('active');
                }
            });
        });
    }

    jQuery('.ctagallery .swiper').each(function(index) {
        var ctagallerySwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: 0,
            slidesPerView: 1,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            speed: 1000,
            // effect: "cards",
            effect: "creative",
            creativeEffect: {
                prev: {
                    translate: [0, 0, 0],
                },
                next: {
                    translate: [0, "calc(100% + 195px)", 0],
                },
            },
            pagination: {
                el: jQuery('.ctagallery .swiper-pagination')[index],
                clickable: true,
                renderBullet: function (index, className) {
                    let number = index + 1;
                    if (number < 10) {
                        number = '0'+number;
                    }
                    return '<span class="' + className + '">' + number + "</span>";
                },
            },
        });
    });

    jQuery('.achievements .swiper').each(function(index) {
        var achievementsSwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: 0,
            slidesPerView: 1,
            navigation: {
                nextEl: jQuery('.achievements .swiper-button-next')[index],
                prevEl: jQuery('.achievements .swiper-button-prev')[index],
            },
            pagination: {
                el: jQuery('.achievements .swiper-pagination')[index],
                clickable: true,
                renderBullet: function (index, className) {
                    let number = index + 1;
                    if (number < 10) {
                        number = '0'+number;
                    }
                    return '<span class="' + className + '">' + number + "</span>";
                },
            },
            breakpoints: {
                600: {
                    slidesPerView: 1.75,
                },
                1100: {
                    slidesPerView: 2.25,
                },
                1270: {
                    slidesPerView: 2.5,
                },
                1376: {
                    slidesPerView: 2.5,
                },
            },
        });
    });

    jQuery('.biography .swiper').each(function(index) {
        let stage = this.parentNode.parentNode;
        var biographySwiper = new Swiper(jQuery(this)[0], {
            spaceBetween: (stage.classList.contains('stage-awards')) ? 27 : 0,
            slidesOffsetAfter: (stage.classList.contains('stage-awards')) ? 27 : 0,
            slidesPerView: 1,
            autoHeight: (stage.classList.contains('stage-life') || stage.classList.contains('stage-job') || stage.classList.contains('stage-study')) ? false : true,
            effect: (stage.classList.contains('stage-publications') || stage.classList.contains('stage-awards')) ? 'slide' : 'fade',
            navigation: {
                nextEl: jQuery('.biography .swiper-button-next')[index],
                prevEl: jQuery('.biography .swiper-button-prev')[index],
            },
            pagination: {
                el: jQuery('.biography .swiper-pagination')[index],
                clickable: true,
                renderBullet: function (index, className) {
                    let number = index;
                    if (stage.classList.contains('stage-study') || stage.classList.contains('stage-job')){
                        if (stage.querySelectorAll('.swiper-slide')[index].querySelector('.year')){
                            number = stage.querySelectorAll('.swiper-slide')[index].querySelector('.year').innerText;
                            number = number.replace(/\s/g, '');
                        }
                    } else {
                        number = index + 1;
                        if (number < 10) {
                            number = '0'+number;
                        }
                    }
                    return '<span class="' + className + '">' + number + "</span>";
                },
            },
            breakpoints: {
                1024: {
                    slidesPerView: (stage.classList.contains('stage-awards')) ? 1.75 : 1,
                },
                1376: {
                    slidesPerView: (stage.classList.contains('stage-awards')) ? 2.1 : 1,
                },
            },
        });
        biographySwiper.on('slideChange', function (a) {
            let active = a.slides[a.activeIndex];
            let prev = a.slides[a.activeIndex - 1];
            
            if (prev && jQuery(active).find('.start')[0]) {
                let startActive = jQuery(active).find('.start')[0].innerText;
                let endActive = jQuery(active).find('.end')[0].innerText;
                
                let startPrev = jQuery(prev).find('.start')[0].innerText;
                let endPrev = jQuery(prev).find('.end')[0].innerText;
                jQuery(prev)[0].classList.remove('animate-start');
                jQuery(active)[0].classList.remove('animate-start');
                jQuery(prev)[0].classList.remove('animate-end');
                jQuery(active)[0].classList.remove('animate-end');
    
                if (startPrev != startActive) {
                    jQuery(prev)[0].classList.add('animate-start');
                    jQuery(active)[0].classList.add('animate-start');
                }
                if (endPrev != endActive) {
                    jQuery(prev)[0].classList.add('animate-end');
                    jQuery(active)[0].classList.add('animate-end');
                }
            }
            
        });
    });

    if (document.getElementById('publicationsNav')){
        publicationsNavPosition();
    }

    if (document.getElementById('achievementsNav')){
        achievementsNavPosition();
    }

    if (document.getElementById('biographyNavPosition')){
        biographyNavPosition();
    }

});

window.addEventListener('resize', function() {
    
    drawBlur();

});

window.addEventListener('scroll', function() {
    
    if (document.getElementById('publicationsNav')){
        publicationsNavPosition();
    }

    if (document.getElementById('achievementsNav')){
        achievementsNavPosition();
    }

    if (document.getElementById('biographyNav')){
        biographyNavPosition();
    }

    spySections();

});

const publicationsNavPosition = () => {
    let nav = document.getElementById('publicationsNav');
    let navTop = nav.getBoundingClientRect().top;
    let navHeight = document.getElementById('publicationsNavInner').offsetHeight;
    let max = window.innerHeight - navHeight;
    if (navTop < max) {
        nav.classList.add('fixed');
    } else {
        nav.classList.remove('fixed');
    }
};

const achievementsNavPosition = () => {
    let nav = document.getElementById('achievementsNav');
    let navTop = nav.getBoundingClientRect().top;
    let navHeight = document.getElementById('achievementsNavInner').offsetHeight;
    let max = window.innerHeight - navHeight;
    if (navTop < max) {
        nav.classList.add('fixed');
    } else {
        nav.classList.remove('fixed');
    }
};

const biographyNavPosition = () => {
    let nav = document.getElementById('biographyNav');
    let navTop = nav.getBoundingClientRect().top;
    let navHeight = document.getElementById('biographyNavInner').offsetHeight;
    let max = window.innerHeight - navHeight;
    if (navTop < max) {
        nav.classList.add('fixed');
    } else {
        nav.classList.remove('fixed');
    }
};

const stayFixed = (section, move) => {
    window.addEventListener('scroll', (e) => {
        const coordinatesSection = section.getBoundingClientRect();
        if (coordinatesSection.top < 0 && coordinatesSection.bottom > window.innerHeight){
            section.classList.add('fixed');
            section.classList.remove('absoluted');  
            if (move) {
                let distance = coordinatesSection.top;
                section.querySelectorAll('.wrapper')[0].style.setProperty('left', distance+'px');
            }
            if (document.getElementById(section.id).getAttribute('data-nav')){
                document.querySelectorAll('a[data-nav]').forEach((item) => {
                    if (item.getAttribute('data-nav') == document.getElementById(section.id).getAttribute('data-nav')) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                })
            }
        } else {
            section.classList.remove('fixed');
            if ( coordinatesSection.bottom < window.innerHeight ) {
                section.classList.add('absoluted');
            } else {
                section.classList.remove('absoluted');  
            }
        }
    });
}

const spySections = () => {
  let i = 0;
  let sections = new Array;
  let scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;
  scrollPosition = scrollPosition + (window.innerHeight * 0.25);

  Array.prototype.forEach.call(document.querySelectorAll('.achievement, .stage, .publication'), (e) => {
    sections[e.id] = e.offsetTop;
  });

  for (i in sections) {
    if (sections[i] <= scrollPosition) {
      document.querySelectorAll('[data-nav='+i+']')[0].classList.add('viewport');
      document.querySelectorAll('a[data-section]').forEach((link) => {
        if (link.getAttribute('data-section') == i){
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    } else {
      document.querySelectorAll('[data-nav='+i+']')[0].classList.remove('viewport');
    }
  }
}

const drawBlur = () => {
    setTimeout(function(){
        let blurTop = document.getElementById('menu-header-primary').getBoundingClientRect().top;
        let blurLeft = document.getElementById('menu-header-primary').getBoundingClientRect().left;
        let blurWidth = document.getElementById('menu-header-primary').clientWidth;
        let blurHeight = document.getElementById('menu-header-primary').offsetHeight;
        document.getElementById('blur').style.top = blurTop+'px';
        document.getElementById('blur').style.left = blurLeft+'px';
        document.getElementById('blur').style.width = blurWidth+'px';
        document.getElementById('blur').style.height = blurHeight+'px';
    }, 100);
}