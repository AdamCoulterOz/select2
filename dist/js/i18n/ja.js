/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nja = factory());
})(this, (function () { 'use strict';

  // Japanese
    var ja = {
      errorLoading: function () {
        return '結果が読み込まれませんでした';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = overChars + ' 文字を削除してください';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = '少なくとも ' + remainingChars + ' 文字を入力してください';

        return message;
      },
      loadingMore: function () {
        return '読み込み中…';
      },
      maximumSelected: function (args) {
        var message = args.maximum + ' 件しか選択できません';

        return message;
      },
      noResults: function () {
        return '対象が見つかりません';
      },
      searching: function () {
        return '検索しています…';
      },
      removeAllItems: function () {
        return 'すべてのアイテムを削除';
      }
    };

  return ja;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
