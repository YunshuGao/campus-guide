// Loads an H5P activity from local data, so it works on a web server, in a sub-folder and straight from a folder on a computer.
(function(){
  var real=window.fetch, data=window.H5P_DATA||{};
  window.fetch=function(u,o){ var s=String((u&&u.url)||u).split('?')[0]; for(var k in data){ if(s.slice(-(k.length+1))==='/'+k){ return Promise.resolve(new Response(JSON.stringify(data[k]),{headers:{'Content-Type':'application/json'}})); } } return real.call(window,u,o); };
  window.startH5P=function(name){
    var el=document.getElementById('activity');
    new H5PStandalone.H5P(el,{id:name,h5pJsonPath:'.',librariesPath:'../libraries',frameJs:'../player/frame.bundle.js',frameCss:'../player/styles/h5p.css',customCss:['../look-h5p.css'],customJs:['../frame.js'],frame:false,copyright:false,export:false,icon:false,embed:false,fullScreen:name==='watch'})
      .then(function(){ var f=el.querySelector('iframe'); if(f){ f.title=document.title; try{ f.contentDocument.title=document.title; }catch(e){} } window.h5pReady=true; })
      .catch(function(e){ el.textContent='The activity did not load. Refresh the page and try again.'; console.error(e); });
  };
})();
