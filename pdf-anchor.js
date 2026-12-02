// Store a selection in page-relative coordinates so zoom and device size do not affect it.
exports.serialize = function serialize(anchor, bookId) {
    if (anchor == null) return null;
    const validRect = r => Array.isArray(r) && r.length === 4 &&
        r.every(n => Number.isFinite(n) && n >= 0 && n <= 1) &&
        r[0] < r[2] && r[1] < r[3];
    if (anchor.bookId !== bookId || !Number.isSafeInteger(anchor.page) || anchor.page < 1 ||
        !Array.isArray(anchor.rects) || !anchor.rects.length || anchor.rects.length > 400 ||
        !anchor.rects.every(validRect)) throw Error('PDF 划线位置无效，请重新选择本页文字');
    return JSON.stringify({page:anchor.page, rects:anchor.rects});
};
