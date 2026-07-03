import { useRef, useState } from 'react';
import { Camera, Check, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENU } from '../data/menu';
import { resizeImageToDataUrl } from '../lib/image';
import TopBar from '../components/TopBar';

const DRINK_OPTIONS = MENU.filter((m) => m.category !== 'pastry');

export default function Profile() {
  const { profile, setProfile } = useApp();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [birthday, setBirthday] = useState(profile.birthday ?? '');
  const [favoriteDrink, setFavoriteDrink] = useState(profile.favoriteDrink ?? '');
  const [avatar, setAvatar] = useState(profile.avatar);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await resizeImageToDataUrl(file);
    setAvatar(dataUrl);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setProfile({
      name,
      email,
      phone,
      birthday: birthday || null,
      favoriteDrink: favoriteDrink || null,
      avatar,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="pb-24">
      <TopBar title="Profile" />

      <div className="px-6 mt-6">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-24 h-24 rounded-full bg-ink flex items-center justify-center overflow-hidden"
            aria-label="Change profile picture"
          >
            {avatar ? (
              <img src={avatar} alt="Your profile" className="w-full h-full object-cover" />
            ) : (
              <User size={36} className="text-white" />
            )}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload profile picture"
            className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white border border-mist flex items-center justify-center"
          >
            <Camera size={15} className="text-ink" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </div>

        <form onSubmit={handleSave} className="bg-white rounded-2xl p-4 border border-mist flex flex-col gap-3">
          <label className="text-xs font-medium text-steel">
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink text-ink"
            />
          </label>
          <label className="text-xs font-medium text-steel">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink text-ink"
            />
          </label>
          <label className="text-xs font-medium text-steel">
            Phone Number
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="082 123 4567"
              className="mt-1 w-full border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink text-ink"
            />
          </label>
          <label className="text-xs font-medium text-steel">
            Birthday
            <input
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              className="mt-1 w-full border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink text-ink"
            />
          </label>
          <p className="text-[11px] text-steel -mt-1.5">We'll use this to give you a free coffee on your birthday 🎂</p>

          <label className="text-xs font-medium text-steel">
            Favorite Coffee
            <select
              value={favoriteDrink}
              onChange={(e) => setFavoriteDrink(e.target.value)}
              className="mt-1 w-full border border-mist rounded-xl px-3 py-2.5 text-sm outline-none focus:border-ink text-ink bg-white"
            >
              <option value="">Pick your go-to ☕</option>
              {DRINK_OPTIONS.map((drink) => (
                <option key={drink.id} value={drink.id}>
                  {drink.name}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            className="mt-1 w-full bg-ink text-white font-semibold rounded-full py-3 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            {saved ? (
              <>
                <Check size={16} /> Saved
              </>
            ) : (
              'Save'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
