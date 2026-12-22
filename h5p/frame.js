/* Lets the captions come from local data instead of a second file. */
(function(){ var g=H5P.getPath; H5P.getPath=function(p,id){ return /^data:/.test(p)?p:g(p,id); }; })();
