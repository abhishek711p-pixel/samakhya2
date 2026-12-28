// var UATsiteLink = "http://test2.dhruvwebstack.com/blog/handlers/SocialPosts.ashx?method=getlatestposts";
var siteLink = "https://samkhyatec.com/blog/handlers/SocialPosts.ashx?method=getlatestposts";
var jsonLinkedinPosts = [{
        "link": "https://www.linkedin.com/posts/samkhya-technologies-pvt-ltd_sapopenings-sapcommunity-sapfiori-activity-6753371996907806720-qKE_",
        "url": '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:6753371996538712064" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>',
    },
    {
        "link": "https://www.linkedin.com/posts/samkhya-technologies-pvt-ltd_corporatetraining-sapabap-abaponhana-activity-6702489764882337792-Xtyl",
        "url": '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:6702489764098015232" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>'
    },
    {
        "link": "https://www.linkedin.com/posts/samkhya-technologies-pvt-ltd_sapsd-sd-salesorders-activity-6681986691881938944-zVsm",
        "url": '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:6681986690833371136" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>'
    },
    {
        "link": "https://www.linkedin.com/posts/samkhya-technologies-pvt-ltd_sapbasis-basis-systems-activity-6682202197184258049-GA0u",
        "url": '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:6682202196366393344" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>'
    },
    {
        "link": "https://www.linkedin.com/posts/samkhya-technologies-pvt-ltd_sap-fieldglass-samkhya-activity-6704043881538953216-69Df",
        "url": '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:6704043880691699714" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>'
    },
    {
        "link": "https://www.linkedin.com/posts/samkhya-technologies-pvt-ltd_sappp-pp-pm-activity-6682202623233277952-TIMY",
        "url": '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:6682202622021144576" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"></iframe>'
    }
];

$(".carousel-control-next,.carousel-control-prev").click(function() {
    document.getElementById("vid1")?.play()?.catch(()=>{});
    document.getElementById("vid2")?.play()?.catch(()=>{});
    document.getElementById("vid3")?.play()?.catch(()=>{});
});
$('#carousel-slides').carousel({
    interval: 4000
});

//Testimonial Carousel
// $('#Carousel2.carousel .carousel-item').each(function() {
//     var next = $(this).next();
//     if (!next.length) {
//         next = $(this).siblings(':first');
//     }
//     next.children(':first-child').clone().appendTo($(this));

//     for (var i = 0; i < 2; i++) {
//         next = next.next();
//         if (!next.length) {
//             next = $(this).siblings(':first');
//         }
//         next.children(':first-child').clone().appendTo($(this));
//     }
// });

window.onload = function() {
    setTimeout(function() {
        document.getElementById("vid0")?.play()?.catch(()=>{});
        document.getElementById("vid1")?.play()?.catch(()=>{});
        document.getElementById("vid2")?.play()?.catch(()=>{});
        document.getElementById("vid3")?.play()?.catch(()=>{});
    }, 1000);
}

$(document).ready(function() {
    LoadLinkedinPosts();
});

function LoadLinkedinPosts() {
    $.ajax({
        url: siteLink,
        cache: false,
        type: 'GET',
        data: '',
        success: function(data) {
            $.each(JSON.parse(data), function(i, v) {
                var iframeElement = $(v.postEmbeddingLink);
                if (iframeElement.attr('src') != undefined) {
                    $("#iframe" + (i + 1)).attr("src", iframeElement.attr('src'));
                    // if (i == 0) {
                    //     $("#carouselLinkedin .carousel-inner").append('<div class="carousel-item active"><embed src="' + iframeElement.attr('src') + '" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"/><a style="position:absolute;left:0; display:inline-block; width:300px; height:200px; z-index:5;"  target="_blank" href="' + v.postTargetLink + '"></a></div>');
                    //     $("#carouselLinkedin .carousel-indicators").append('<li data-target="#carouselLinkedin" data-slide-to="' + i + '" class="active"></li>');
                    // } else {
                    //     $("#carouselLinkedin .carousel-inner").append('<div class="carousel-item"><embed src="' + iframeElement.attr('src') + '" height="200" width="400" frameborder="0" allowfullscreen="" title="Embedded post"/><a style="position:absolute;left:0; display:inline-block; width:300px; height:200px; z-index:5;"  target="_blank" href="' + v.postTargetLink + '"></a></div>');
                    //     $("#carouselLinkedin .carousel-indicators").append('<li data-target="#carouselLinkedin" data-slide-to="' + i + '" class=" ml-0"></li>');
                    // }
                }
            });
        },
        error: function(data) {
            // The original public endpoint may be unavailable. Use the posts embedded
            // in the original page script until the service is restored.
            jsonLinkedinPosts.forEach(function(post, index) {
                var frame = document.getElementById("iframe" + (index + 1));
                if (frame) frame.src = new DOMParser().parseFromString(post.url, "text/html").querySelector("iframe").src;
            });
        }
    });
    // $.each(jsonLinkedinPosts, function(i, v) {
    //     if (i == 0) {
    //         $("#carouselLinkedin .carousel-inner").append('<div class="carousel-item active">' + v.url + '<a style="position:absolute;left:0; display:inline-block; width:300px; height:200px; z-index:5;"  target="_blank" href="' + v.link + '"></a></div>');
    //         $("#carouselLinkedin .carousel-indicators").append('<li data-target="#carouselLinkedin" data-slide-to="' + i + '" class="active"></li>');
    //     } else {
    //         $("#carouselLinkedin .carousel-inner").append('<div class="carousel-item">' + v.url + '<a style="position:absolute;left:0; display:inline-block; width:300px; height:200px; z-index:5;"  target="_blank" href="' + v.link + '"></a></div>');
    //         $("#carouselLinkedin .carousel-indicators").append('<li data-target="#carouselLinkedin" data-slide-to="' + i + '" class=" ml-0"></li>');
    //     }
    // });
}