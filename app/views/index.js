define(['app', 'angular', 'authentication'], function() { 'use strict';

	return ['$scope', '$rootScope', '$route', '$browser', '$location', '$window', 'authentication', function ($scope, $rootScope, $route, $browser, $location, $window, authentication) {

	
		$scope.carouselData=  {
					items :[
						{
							title: "Sustainable Ocean Night at COP 17, Yerevan, Armenia",
							description: "",
							imageUrl: "app/images/carousel/Minister-addressing.jpg",
							targetUrl: "https://enb.iisd.org/sustainable-ocean-night"
						}, 
						{
							title: "Fifth SOI Global Dialogue with RSOs and RFBs",
							description: "",
							imageUrl: "app/images/carousel/Participants-group-photo.jpg",
							targetUrl: " https://www.cbd.int/meetings/SOI-OM-2026-01"
						}, 
						{
							title: "SOI National Workshop for the Philippines",
							description: "",
							imageUrl: "app/images/carousel/soi-workshop-philippines.jpg",
							targetUrl: "https://www.cbd.int/doc/c/b90f/1b0c/fb37be838df2f87a8c64e407/soi-ws-2026-01-01-en.pdf"
						}, 
						{					
							title: "SOI National Workshop for Malaysia",
							description: "",
							imageUrl: "app/images/carousel/soi-malaysia-workshop-202508.jpg",
							targetUrl: "https://www.cbd.int/marine/soi/soi-malaysia-workshop-202508-report-en.pdf"
						}, {
							title: "Intersessional Workshop of the SOI Global Dialogue with RSOs and RFBs",
							description: "",
							imageUrl: "app/images/carousel/soi-gd-rso-rfb.jpg"
							
						}, {
							title: "SOI Workshop for Africa’s Atlantic & Mediterranean coasts",
							description: "",
							imageUrl: "app/images/carousel/SOI-WS-2025-01.jpg",
							targetUrl: "https://www.cbd.int/meetings/SOI-WS-2025-01"
						}, {
							title: "Ocean Day at CBD COP 16: Ocean as the Great Connector",
							description: "",
							imageUrl: "app/images/carousel/ocean-day-cop16.jpg",
							targetUrl: "https://enb.iisd.org/ocean-day"
						}, {
							title: "4th SOI Global Dialogue with Regional Seas Organizations and Regional Fishery Bodies",
							description: "",
							imageUrl: "app/images/carousel/4SOI-GD.jpg",
							targetUrl: "https://www.cbd.int/meetings/SOI-OM-2024-01"
						}, {
							title: "SOI Global Dialogue with Regional Seas Organizations and Regional Fishery Bodies video",
							description: "",
							imageUrl: "app/images/carousel/SOI-GD.png",
							targetUrl: "https://www.youtube.com/watch?v=Zw9pNO2bwU4"
						}, {						
							title: "3rd SOI Global Dialogue with Regional Seas Organizations and Regional Fishery Bodies",
							imageUrl: "app/images/carousel/soi-om-2022-01-group-photo.jpg",
							targetUrl: "https://www.cbd.int/meetings/SOI-OM-2022-01"
						}, {						
							title: "SOI: 10 years of building capacity and catalyzing partnerships to achieve global ocean goals",
							imageUrl: "app/images/carousel/boolet-soi-10years.png",
							targetUrl: "https://www.cbd.int/marine/soi/booklet-soi-10years-en.pdf"
						},{
							title: "Sustainable Ocean Initiative video",
							description: "",
							imageUrl: "app/images/carousel/soi-video.jpg",
							targetUrl: "https://www.youtube.com/watch?v=4q6RiihseQ8&ab_channel=ConventiononBiologicalDiversity"
						},{
							title: "Sustainable Oceans: Marine Biodiversity for the Future We Want",
							description: "",
							imageUrl: "app/images/carousel/soi-marine-biodiversity-video.jpg",
							targetUrl: "https://www.youtube.com/watch?v=73hSF4kC0Lg"
						}

					]
				};
		$(document).ready(function(){
				$('.carousel').carousel({
					interval: 5000
				});
			});
        $rootScope.homePage = true;
        $rootScope.navigation = [];
        $rootScope.navigationTree = [];
    }];
});
