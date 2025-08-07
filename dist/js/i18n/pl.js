/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18npl = factory());
})(this, (function () { 'use strict';

  // Polish
    var charsWords = ['znak', 'znaki', 'znaków'];
    var itemsWords = ['element', 'elementy', 'elementów'];

    var pluralWord = function pluralWord(numberOfChars, words) {
      if (numberOfChars === 1) {
          return words[0];
      } else if (numberOfChars > 1 && numberOfChars <= 4) {
        return words[1];
      } else if (numberOfChars >= 5) {
        return words[2];
      }
    };
    
    var pl = {
      errorLoading: function () {
        return 'Nie można załadować wyników.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        return 'Usuń ' + overChars + ' ' + pluralWord(overChars, charsWords);
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;
        
        return 'Podaj przynajmniej ' + remainingChars + ' ' +
          pluralWord(remainingChars, charsWords);
      },
      loadingMore: function () {
        return 'Trwa ładowanie…';
      },
      maximumSelected: function (args) {
        return 'Możesz zaznaczyć tylko ' + args.maximum + ' ' +
          pluralWord(args.maximum, itemsWords);
      },
      noResults: function () {
        return 'Brak wyników';
      },
      searching: function () {
        return 'Trwa wyszukiwanie…';
      },
      removeAllItems: function () {
        return 'Usuń wszystkie przedmioty';
      }
    };

  return pl;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
