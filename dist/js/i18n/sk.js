/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nsk = factory());
})(this, (function () { 'use strict';

  // Slovak

    // use text for the numbers 2 through 4
    var smallNumbers = {
      2: function (masc) { return (masc ? 'dva' : 'dve'); },
      3: function () { return 'tri'; },
      4: function () { return 'štyri'; }
    };

    var sk = {
      errorLoading: function () {
        return 'Výsledky sa nepodarilo načítať.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        if (overChars == 1) {
          return 'Prosím, zadajte o jeden znak menej';
        } else if (overChars >= 2 && overChars <= 4) {
          return 'Prosím, zadajte o ' + smallNumbers[overChars](true) +
            ' znaky menej';
        } else {
          return 'Prosím, zadajte o ' + overChars + ' znakov menej';
        }
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        if (remainingChars == 1) {
          return 'Prosím, zadajte ešte jeden znak';
        } else if (remainingChars <= 4) {
          return 'Prosím, zadajte ešte ďalšie ' +
            smallNumbers[remainingChars](true) + ' znaky';
        } else {
          return 'Prosím, zadajte ešte ďalších ' + remainingChars + ' znakov';
        }
      },
      loadingMore: function () {
        return 'Načítanie ďalších výsledkov…';
      },
      maximumSelected: function (args) {
        if (args.maximum == 1) {
          return 'Môžete zvoliť len jednu položku';
        } else if (args.maximum >= 2 && args.maximum <= 4) {
          return 'Môžete zvoliť najviac ' + smallNumbers[args.maximum](false) +
            ' položky';
        } else {
          return 'Môžete zvoliť najviac ' + args.maximum + ' položiek';
        }
      },
      noResults: function () {
        return 'Nenašli sa žiadne položky';
      },
      searching: function () {
        return 'Vyhľadávanie…';
      },
      removeAllItems: function () {
        return 'Odstráňte všetky položky';
      }
    };

  return sk;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
