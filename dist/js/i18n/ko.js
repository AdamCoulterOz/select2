/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nko = factory());
})(this, (function () { 'use strict';

  // Korean
    var ko = {
      errorLoading: function () {
        return '결과를 불러올 수 없습니다.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = '너무 깁니다. ' + overChars + ' 글자 지워주세요.';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = '너무 짧습니다. ' + remainingChars + ' 글자 더 입력해주세요.';

        return message;
      },
      loadingMore: function () {
        return '불러오는 중…';
      },
      maximumSelected: function (args) {
        var message = '최대 ' + args.maximum + '개까지만 선택 가능합니다.';

        return message;
      },
      noResults: function () {
        return '결과가 없습니다.';
      },
      searching: function () {
        return '검색 중…';
      },
      removeAllItems: function () {
        return '모든 항목 삭제';
      }
    };

  return ko;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
