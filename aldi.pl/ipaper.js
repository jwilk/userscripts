let script = document.querySelector('script#__NEXT_DATA__');
let div = document.querySelector('#content .margin-wrapper div');
if (div !== null && div.childElementCount == 0) {
    let params = script.textContent;
    params = JSON.parse(params);
    let paper_url = params.props.pageProps.page.link;
    paper_url += '/GetPDF.ashx';
    let link = document.createElement('a');
    link.href = paper_url;
    link.text = 'PDF'
    div.appendChild(link);
}

/* vim:set ts=4 sts=4 sw=4 et: */
