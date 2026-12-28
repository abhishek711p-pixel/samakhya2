var socialLinks = [{
        title: "Facebook",
        hrefLink: "https://www.facebook.com/Samkhya-Technologies-Pvt-Ltd-100855791992898",
        iconClassName: "fab fa-facebook",
        active: true
    },
    {
        title: "Twitter",
        hrefLink: "https://twitter.com/SamkhyaTechnol1",
        iconClassName: "fab fa-twitter",
        active: true
    },
    {
        title: "Linkedin",
        hrefLink: "https://www.linkedin.com/company/samkhya-technologies-pvt-ltd/",
        iconClassName: "fab fa-linkedin",
        active: true
    },
    {
        title: "Youtube",
        hrefLink: "https://www.youtube.com/channel/UCLstQ6n4oJS_vd2PEtoRFuw/featured",
        iconClassName: "fab fa-youtube",
        active: true
    },
];
document.write("ABC");
$(document).ready(function() {
    var result = IEdetection();
    console.log("Browser Check:", result);
    if (result == "Not IE" || result == "IE 18") {
        bindSocialLinks();
        $("#navbarCollapse li.nav-item a").removeClass("text-sm-center");
        $(".fa-ul li:nth-child(2)").addClass("mb-2");
        $("#navbarCollapse").removeClass("p-4").addClass("px-4");
        //$(".inner-page-main-div").removeClass("mt-2");
        // $(window).scroll(function() {
        //     if ($(document).scrollTop() > 30) {
        //         $(".navbar").addClass("nav__color__change");
        //     } else {
        //         $(".navbar").removeClass("nav__color__change");
        //     }
        // });
        var scrollLink = $(".scroll");
        scrollLink.click(function(e) {
            let elem = $(this.hash);
            if (elem.length) {
                e.preventDefault();
                $("body,html").animate({
                    scrollTop: elem.offset().top
                }, 1000);
            }
        });
        // $(".navbar-nav>li>a").on("click", function() {
        //     $(".navbar-collapse").collapse("hide");
        // });
    } else {
        $("body").html("<div class='container-fluid m-0 mt-4 p-4 text-center'><h1 class='display-3 text-danger'><i class='fas fa-ban'></i> Sorry !!!</h1><p class='h3'> You are viewing this webpage in Legacy Browser<br/><br/><span class='text-primary h2'>Please use modern browsers for best experience</span></p></div>");
    }
});

function bindSocialLinks() {
    $.each(socialLinks, function(i, v) {
        $(".footer__footer_social ul").append('<li class="d-inline-block mx-2"><a class="text-light" target="_blank" href="' + v.hrefLink + '"><i class="' + v.iconClassName + '"></i></a></li>');
        $(".top_aboutus_social").append('<li class="d-inline-block mx-2"><a class="text-light" target="_blank" href="' + v.hrefLink + '"><i class="' + v.iconClassName + ' fa-3x"></i></a></li>');
    });
}

function IEdetection() {
    var ua = window.navigator.userAgent;
    var msie = ua.indexOf('MSIE ');
    if (msie > 0) {
        // IE 10 or older, return version number 
        return ('IE ' + parseInt(ua.substring(
            msie + 5, ua.indexOf('.', msie)), 10));
    }
    var trident = ua.indexOf('Trident/');
    if (trident > 0) {
        // IE 11, return version number 
        var rv = ua.indexOf('rv:');
        return ('IE ' + parseInt(ua.substring(
            rv + 3, ua.indexOf('.', rv)), 10));
    }
    var edge = ua.indexOf('Edge/');
    if (edge > 0) {
        //Edge (IE 12+), return version number 
        return ('IE ' + parseInt(ua.substring(
            edge + 5, ua.indexOf('.', edge)), 10));
    }
    // User uses other browser 
    return ('Not IE');
}