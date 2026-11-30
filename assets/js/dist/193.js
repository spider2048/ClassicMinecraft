module.exports = function (e, t) {
  var i = "abcdef".split("").concat(t);
  var r = [];
  if (e.indexOf("lo") >= 0) {
    r.push("lo=e[k+n]");
  }
  if (e.indexOf("hi") >= 0) {
    r.push("hi=e[k+o]");
  }
  i.push(n.replace("_", r.join()).replace("$", e));
  return Function.apply(undefined, i);
};
var n = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m";