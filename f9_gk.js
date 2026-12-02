/* Gemini key is tied to the signed-in account. Stored only on this device under saraty.gk.<uid>; never uploaded, never synced, hidden when signed out or on another account. */
(function(){var gi=Storage.prototype.getItem,si=Storage.prototype.setItem,ri=Storage.prototype.removeItem,P='saraty.gk';
function uid(){try{return(JSON.parse(gi.call(localStorage,'saraty.sync')||'{}')||{}).uid||''}catch(e){return''}}
Storage.prototype.getItem=function(k){if(this===localStorage&&k===P){var u=uid();if(!u)return null;var v=gi.call(this,P+'.'+u);if(v==null){var old=gi.call(this,P);if(old){si.call(this,P+'.'+u,old);ri.call(this,P);v=old}}return v}return gi.call(this,k)};
Storage.prototype.setItem=function(k,v){if(this===localStorage&&k===P){var u=uid();if(!u)return;return si.call(this,P+'.'+u,v)}return si.call(this,k,v)};
Storage.prototype.removeItem=function(k){if(this===localStorage&&k===P){var u=uid();if(u)ri.call(this,P+'.'+u);return}return ri.call(this,k)};
window.GKUID=uid;window.GKDEL=function(u){if(u)ri.call(localStorage,P+'.'+u)};
})();
