/**
 * Định dạng ngày tháng năm và giờ phút theo chuẩn Việt Nam
 * @param {string | Date} dateString - Chuỗi ngày tháng hoặc đối tượng Date
 * @returns {string} - Chuỗi đã định dạng (VD: 14:30 15/05/2026)
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'Vừa xong';
  
  try {
    const date = new Date(dateString);
    
    // Kiểm tra nếu date không hợp lệ
    if (isNaN(date.getTime())) return 'Vừa xong';

    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  } catch (err) {
    return 'Vừa xong';
  }
};

/**
 * Định dạng chỉ ngày tháng năm (không có giờ)
 * @param {string | Date} dateString 
 * @returns {string}
 */
export const formatDateOnly = (dateString) => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleDateString('vi-VN');
  } catch (err) {
    return '';
  }
};
