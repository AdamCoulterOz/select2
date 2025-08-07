/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18ncs = factory());
})(this, (function () { 'use strict';

  // Czech
    function small (count, masc) {
      switch(count) {
        case 2:
          return masc ? 'dva' : 'dvě';
        case 3:
          return 'tři';
        case 4:
          return 'čtyři';
      }
      return '';
    }
    var cs = {
      errorLoading: function () {
        return 'Výsledky nemohly být načteny.';
      },
      inputTooLong: function (args) {
        var n = args.input.length - args.maximum;

        if (n == 1) {
          return 'Prosím, zadejte o jeden znak méně.';
        } else if (n <= 4) {
          return 'Prosím, zadejte o ' + small(n, true) + ' znaky méně.';
        } else {
          return 'Prosím, zadejte o ' + n + ' znaků méně.';
        }
      },
      inputTooShort: function (args) {
        var n = args.minimum - args.input.length;

        if (n == 1) {
          return 'Prosím, zadejte ještě jeden znak.';
        } else if (n <= 4) {
          return 'Prosím, zadejte ještě další ' + small(n, true) + ' znaky.';
        } else {
          return 'Prosím, zadejte ještě dalších ' + n + ' znaků.';
        }
      },
      loadingMore: function () {
        return 'Načítají se další výsledky…';
      },
      maximumSelected: function (args) {
        var n = args.maximum;

        if (n == 1) {
          return 'Můžete zvolit jen jednu položku.';
        } else if (n <= 4) {
          return 'Můžete zvolit maximálně ' + small(n, false) + ' položky.';
        } else {
          return 'Můžete zvolit maximálně ' + n + ' položek.';
        }
      },
      noResults: function () {
        return 'Nenalezeny žádné položky.';
      },
      searching: function () {
        return 'Vyhledávání…';
      },
      removeAllItems: function () {
        return 'Odstraňte všechny položky';
      }
    };

  return cs;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
