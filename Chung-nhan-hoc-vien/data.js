/* Chứng nhận học viên - data (2026-11-30)
   A sample of 14 real, public records copied from certificate.pso.edu.vn (name, masked phone,
   certificate number, dates) with the issued certificate images, linked from PSO's S3 bucket.
   The certificate artwork is the existing one - not redesigned (user, 2026-11-30).
   TODO Tech: replace with the certificate.pso.edu.vn API (search by name / by number, trainee, certificate, PDF). */
(function () {
  var S3 = 'https://pso-certificate.s3.ap-southeast-2.amazonaws.com/';
  window.CN_DATA = {
    courses: {
      ceo:  { t: 'CEO MasterClass', kind: 'MasterClass', prog: 'Đào tạo ngắn hạn' },
      aimw: { t: 'AI Mastery for Work', kind: 'Khóa học', prog: 'Đào tạo ngắn hạn' },
      aitl: { t: 'AI Transformation for Business Leaders', kind: 'Khóa học', prog: 'Đào tạo ngắn hạn' },
      amz:  { t: 'Xây dựng Thương hiệu và Tâm lý học hành vi Trong Kinh Doanh Amazon', kind: 'Workshop', prog: 'ACEEP 2026' }
    },
    /* trainee: id (live trainee hash), name, masked phone, certificates [course, number, start, issued, image] */
    trainees: [
      { id: '588285fe7b7553dad76dea59b9a05ec5', n: 'Phan Thị Thu Hà', p: '097****114', c: [['ceo', '31052602', '19/04/2026', '31/05/2026', S3 + 'ceo_master_class/ceo_master_class_phan_thi_thu_ha.png']] },
      { id: 'd0c03ca3ecce2b3844e6af5b0e9892d9', n: 'Đào Văn Hòa', p: '090****249', c: [['ceo', '31052610', '19/04/2026', '31/05/2026', S3 + 'ceo_master_class/ceo_master_class_dao_van_hoa.png']] },
      { id: '9506726bc1dc22dc35bd53faafd40916', n: 'Ngô Tuấn Mạnh', p: '096****999', c: [['aimw', 'AI0230052604', '23/05/2026', '30/05/2026', S3 + 'ai_driven/ai_ngo_tuan_manh.jpeg']] },
      { id: '3ab08e70cb3b4dc0c85309da259f7d1c', n: 'Nguyễn Phương An', p: '093****896', c: [['aimw', 'AI0230052611', '23/05/2026', '30/05/2026', S3 + 'ai_driven/ai_nguyen_phuong_an.jpeg']] },
      { id: 'a31b46ba5e27601e5a93d3436d1b7e5e', n: 'Phạm Minh Vũ', p: '098****984', c: [['aitl', 'AI0320092606', '19/09/2026', '20/09/2026', S3 + 'ai_transformation_for_business_leader/06_pham_minh_vu.jpg']] },
      { id: '1769be300c1be51e840aef88ad686ce2', n: 'Nguyễn Hồng Anh Thư', p: '091****279', c: [['aitl', 'AI0320092614', '19/09/2026', '20/09/2026', S3 + 'ai_transformation_for_business_leader/14_nguyen_hong_anh_thu.jpg']] },
      { id: 'd0e765fed5ddd1b704dbbec5fbf0d20c', n: 'Nguyễn Mai Khanh', p: '090****350', c: [['aimw', 'AI0406102607', '08/09/2026', '06/10/2026', S3 + 'ai_mastery_for_work/07_nguyen_mai_khanh.jpg']] },
      { id: '380e9e44839743862ecbbe80bd1930c1', n: 'Lê Thị Mai Linh', p: '090****111', c: [['aimw', 'AI0406102614', '08/09/2026', '06/10/2026', S3 + 'ai_mastery_for_work/14_le_thi_mai_linh.jpg']] },
      { id: '4c6e202e084727a0b9076f6fcc73e612', n: 'Nguyễn Vân Thảo', p: '094****696', c: [['aimw', 'AI0406102622', '08/09/2026', '06/10/2026', S3 + 'ai_mastery_for_work/22_nguyen_van_thao.jpg']] },
      { id: '3456414a5205ea2a08ba916b73e9ac75', n: 'Đặng Sĩ Tiến', p: '070****704', c: [['aimw', 'AI0406102624', '08/09/2026', '06/10/2026', S3 + 'ai_mastery_for_work/24_dang_si_tien.jpg']] },
      { id: '283b579a6a12b0be9ff6ee5632cd20de', n: 'Trà Tiến Việt', p: '090****908', c: [['amz', 'WORKSHOP-ACEEP-PSO-2026-0001', '17/10/2026', '17/10/2026', S3 + 'tam_ly_hoc_hanh_vi_amazon/0001_tra_tien_viet.jpg']] },
      { id: '1d0438a0e381cce4e3ff92a923295f0a', n: 'Hoàng Minh Quốc Nguyên', p: '090****559', c: [['amz', 'WORKSHOP-ACEEP-PSO-2026-0002', '17/10/2026', '17/10/2026', S3 + 'tam_ly_hoc_hanh_vi_amazon/0002_hoang_minh_quoc_nguyen.jpg']] },
      { id: 'e711c46121ca326529366e496a56e07f', n: 'Lê Nguyễn Hoàng Dũng', p: '086****099', c: [['amz', 'WORKSHOP-ACEEP-PSO-2026-0003', '17/10/2026', '17/10/2026', S3 + 'tam_ly_hoc_hanh_vi_amazon/0003_le_nguyen_hoang_dung.jpg']] },
      { id: '1ecac9e89d76cf36a4f794e5b8d21d43', n: 'Nguyễn Thanh Tùng', p: '098****194', c: [['amz', 'WORKSHOP-ACEEP-PSO-2026-0005', '17/10/2026', '17/10/2026', S3 + 'tam_ly_hoc_hanh_vi_amazon/0005_nguyen_thanh_tung.jpg']] }
    ]
  };
})();
