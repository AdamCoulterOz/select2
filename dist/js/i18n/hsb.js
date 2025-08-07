/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nhsb = factory());
})(this, (function () { 'use strict';

  // Upper Sorbian
    var charsWords = ['znamješko', 'znamješce', 'znamješka','znamješkow'];
    var itemsWords = ['zapisk', 'zapiskaj', 'zapiski','zapiskow'];

    var pluralWord = function pluralWord(numberOfChars, words) {
      if (numberOfChars === 1) {
          return words[0];
      } else if (numberOfChars === 2) {
        return words[1];
      }  else if (numberOfChars > 2 && numberOfChars <= 4) {
        return words[2];
      } else if (numberOfChars >= 5) {
        return words[3];
      }
    };
    
    var hsb = {
      errorLoading: function () {
        return 'Wuslědki njedachu so začitać.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Prošu zhašej ' + overChars + ' ' + 
          pluralWord(overChars, charsWords);
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;
        
        return 'Prošu zapodaj znajmjeńša ' + remainingChars + ' ' +
          pluralWord(remainingChars, charsWords);
      },
      loadingMore: function () {
        return 'Dalše wuslědki so začitaja…';
      },
      maximumSelected: function (args) {
        return 'Móžeš jenož ' + args.maximum + ' ' +
          pluralWord(args.maximum, itemsWords) + 'wubrać';
      },
      noResults: function () {
        return 'Žane wuslědki namakane';
      },
      searching: function () {
        return 'Pyta so…';
      },
      removeAllItems: function () {
        // To DO : in Upper Sorbian.
        return 'Remove all items';
      }
    };

  return hsb;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
