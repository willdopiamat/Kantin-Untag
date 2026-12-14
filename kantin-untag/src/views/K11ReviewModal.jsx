import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Star, ThumbsUp, Send } from 'lucide-react';

export default function K11ReviewModal() {
  const { reviewOrder, currentOrder, showToast, goBack } = useApp();
  const order = reviewOrder || currentOrder;

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState(['Rasa Enak', 'Porsi Kenyang']);
  const [comment, setComment] = useState('Makanan lezat, bumbu meresap pas dan pelayanan ramah!');

  const tags = [
    'Rasa Enak',
    'Porsi Kenyang',
    'Cepat Disajikan',
    'Kemasan Rapi',
    'Harga Bersahabat',
    'Sambal Mantap'
  ];

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi rating
    if (rating < 1 || rating > 5) {
      showToast('Silakan pilih rating bintang 1-5', 'error');
      return;
    }

    // Validasi komentar jika diisi — tidak terlalu panjang
    if (comment.length > 500) {
      showToast('Komentar terlalu panjang (maks 500 karakter)', 'error');
      return;
    }

    try {
      showToast(`Terima kasih! Ulasan ${rating} bintang berhasil dikirim.`);
      goBack();
    } catch (error) {
      console.error('[Review] Galat:', error);
      showToast('Gagal mengirim ulasan. Silakan coba lagi.', 'error');
    }
  };

  return (
    <div className="animate-modal-up flex flex-col flex-1 pb-10 overflow-y-auto bg-white">
      {/* Top Header */}
      <div className="px-6 lg:px-10 pt-4 pb-2 flex items-center gap-3 border-b border-stone-100">
        <button
          type="button"
          onClick={goBack}
          aria-label="Kembali"
          className="w-9 h-9 rounded-full bg-[#FAF9F7] hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-700 transition-all cursor-pointer"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <h1 className="font-bold text-[22px] lg:text-[28px] text-[#292524] tracking-tight">
          Beri Ulasan
        </h1>
      </div>

      <div className="px-6 lg:px-10 py-4 flex flex-col gap-5 lg:max-w-2xl lg:mx-auto lg:w-full">
        {/* Kiosk Info Box */}
        <div className="bg-[#FCECE9] rounded-[18px] p-4 lg:p-6 border border-[#F8D2CC] flex flex-col gap-1 text-center items-center">
          <span className="text-xs lg:text-sm font-bold text-[#C73532] uppercase tracking-wider">
            Ulasan untuk
          </span>
          <h2 className="text-lg lg:text-xl font-bold text-[#292524]">
            {order.kioskName} ({order.kioskCode})
          </h2>
          <span className="text-xs lg:text-sm text-[#625B56]">
            Pesanan #{order.id} • {order.items[0]?.name}
          </span>
        </div>

        {/* Interactive Star Rating */}
        <div className="flex flex-col items-center gap-2 py-2">
          <span className="text-xs lg:text-sm font-semibold text-stone-600">
            Bagaimana kepuasan makanan Anda?
          </span>
          <div className="flex items-center gap-2 lg:gap-3">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = (hoverRating || rating) >= star;
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  aria-label={`Beri rating ${star} dari 5 bintang`}
                  aria-pressed={rating === star}
                  className="p-1 transition-transform hover:scale-125 cursor-pointer"
                >
                  <Star
                    size={32}
                    aria-hidden="true"
                    className={active ? 'fill-amber-400 text-amber-400' : 'text-stone-300 stroke-[1.5]'}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-xs lg:text-sm font-bold text-amber-700">
            {rating === 5 ? 'Sangat Memuaskan! 🌟' : rating === 4 ? 'Enak & Puas 👍' : rating === 3 ? 'Cukup Baik 👌' : 'Perlu Ditingkatkan'}
          </span>
        </div>

        {/* Quick Review Tags */}
        <div className="flex flex-col gap-2">
          <span className="text-xs lg:text-sm font-bold text-[#292524]">
            Apa yang kamu sukai?
          </span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-xs lg:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#C73532] text-white shadow-xs'
                      : 'bg-[#FAF9F7] text-stone-600 border border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Comments */}
        <div className="flex flex-col gap-2">
          <label htmlFor="review-comment" className="text-xs lg:text-sm font-bold text-[#292524]">
            Tulis pengalaman Anda (opsional)
          </label>
          <div className="rounded-[14px] border border-stone-300 focus-within:border-[#C73532] focus-within:ring-2 focus-within:ring-[#FCECE9] p-3.5 bg-white transition-all">
            <textarea
              id="review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Ceritakan rasa masakan, porsi, atau kecepatan pelayanan..."
              rows={3}
              className="w-full text-xs lg:text-sm font-medium text-[#292524] placeholder-stone-400 outline-none resize-none bg-transparent"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full h-[50px] lg:h-[54px] bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.99] text-white font-semibold rounded-[12px] text-sm lg:text-base transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
        >
          <Send size={16} />
          <span>Kirim Ulasan</span>
        </button>
      </div>
    </div>
  );
}
