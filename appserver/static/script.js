require([
    'jquery',
	'splunkjs/mvc',
	'splunkjs/mvc/searchmanager'
], function($, mvc, SearchManager) {

    let tokens = mvc.Components.get("default");

    let GENERATE_FINDINGS_QUERY = `| makeresults count=10`;
    let GROUP_FINDINGS_QUERY = `| makeresults count=10`;

    let SM_GenerateFindings = new SearchManager({
		id: "sm_generate_findings",
		search: GENERATE_FINDINGS_QUERY,
        autostart: false
	}, { tokens: true });

    let SM_GroupFindings = new SearchManager({
		id: "sm_group_findings",
		search: GROUP_FINDINGS_QUERY,
        autostart: false
	}, { tokens: true });

    SM_GenerateFindings.on('search:progress', function(e) {
        $('.message').removeClass('error').removeClass('success');
        $('.message span').text('Generating findings...');
    });

    SM_GenerateFindings.on('search:done', function(e) {
        SM_GroupFindings.startSearch();
    });

    SM_GenerateFindings.on('search:failed search:error', function(e) {   
        $('.btn-generate').removeClass('disabled'); 
        $('.message').removeClass('success').addClass('error');
        $('.message span').text(e);
    });

    SM_GroupFindings.on('search:progress', function(e) {
        $('.message').removeClass('error').removeClass('success');
        $('.message span').text('Grouping findings...');
    });

    SM_GroupFindings.on('search:done', function(e) {
        $('.btn-generate').removeClass('disabled');
        $('.message').removeClass('error').addClass('success');
        $('.message span').text('Complete!');
    });

    SM_GroupFindings.on('search:failed search:error', function(e) {    
        $('.btn-generate').removeClass('disabled');
        $('.message').removeClass('success').addClass('error');
        $('.message span').text(e);
    });

    $('.btn-generate').on('click', function(e) {
        $(this).addClass('disabled');
        SM_GenerateFindings.startSearch();
    });
});