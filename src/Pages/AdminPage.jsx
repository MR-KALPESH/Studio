import { useMemo, useRef, useState } from "react";
import {
  CameraIcon,
  HomeModernIcon,
  PhotoIcon,
  PlusIcon,
  RectangleGroupIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import SEO from "../components/SEO";
import { useSiteContent } from "../context/SiteContentContext";

const sections = [
  { id: "studio", label: "Studio Info", icon: HomeModernIcon },
  { id: "hero", label: "Hero Slides", icon: RectangleGroupIcon },
  { id: "categories", label: "Categories", icon: RectangleGroupIcon },
  { id: "gallery", label: "Gallery Photos", icon: PhotoIcon },
];

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
        {label}
      </span>
      {children}
    </label>
  );
}

function TextInput({ value, onChange, placeholder = "" }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-300"
    />
  );
}

function TextArea({ value, onChange, placeholder = "" }) {
  return (
    <textarea
      rows="4"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-300"
    />
  );
}

function UploadBox({ title, image, onUpload }) {
  const inputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpload(dataUrl);
    event.target.value = "";
  };

  return (
    <div className="rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-4">
      <div className="overflow-hidden rounded-[1.25rem] border border-neutral-200 bg-white">
        {image ? (
          <img src={image} alt={title} className="h-64 w-full object-cover" />
        ) : (
          <div className="flex h-64 items-center justify-center text-neutral-400">
            <CameraIcon className="h-12 w-12" />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-neutral-950">{title}</p>
          <p className="text-xs text-neutral-500">Direct image upload</p>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-full bg-neutral-950 px-4 py-2 text-sm text-white"
        >
          Upload
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}

function MenuButton({ active, icon, label, onClick }) {
  const IconComponent = icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
        active
          ? "bg-brand-500 text-white"
          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
      }`}
    >
      <IconComponent className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function BigCard({ active, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-[1.5rem] border p-5 text-left transition ${
        active
          ? "border-brand-300 bg-brand-50"
          : "border-neutral-200 bg-white hover:bg-neutral-50"
      }`}
    >
      <h3 className="font-display text-2xl text-neutral-950">{title}</h3>
      {subtitle ? (
        <p className="mt-2 text-sm leading-7 text-neutral-600">{subtitle}</p>
      ) : null}
    </button>
  );
}

export default function AdminPage() {
  const { content, setContent, resetContent } = useSiteContent();
  const [saved, setSaved] = useState(false);
  const [section, setSection] = useState("studio");
  const [heroIndex, setHeroIndex] = useState(0);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const categoryOptions = useMemo(
    () => content.categories.map((item) => item.title),
    [content.categories]
  );

  const activeHero = content.heroSlides[heroIndex];
  const activeCategory = content.categories[categoryIndex];
  const activeGallery = content.galleryItems[galleryIndex];

  const updateSiteMeta = (key, value) => {
    setSaved(false);
    setContent((current) => ({
      ...current,
      siteMeta: { ...current.siteMeta, [key]: value },
    }));
  };

  const updateHero = (key, value) => {
    setSaved(false);
    setContent((current) => ({
      ...current,
      heroSlides: current.heroSlides.map((item, index) =>
        index === heroIndex ? { ...item, [key]: value } : item
      ),
    }));
  };

  const updateCategory = (key, value) => {
    setSaved(false);
    setContent((current) => ({
      ...current,
      categories: current.categories.map((item, index) =>
        index === categoryIndex ? { ...item, [key]: value } : item
      ),
    }));
  };

  const updateGallery = (key, value) => {
    setSaved(false);
    setContent((current) => ({
      ...current,
      galleryItems: current.galleryItems.map((item, index) =>
        index === galleryIndex ? { ...item, [key]: value } : item
      ),
    }));
  };

  const addHeroSlide = () => {
    setSaved(false);
    setContent((current) => ({
      ...current,
      heroSlides: [
        ...current.heroSlides,
        { eyebrow: "New Slide", title: "Add new title", text: "Add new description", image: "" },
      ],
    }));
    setHeroIndex(content.heroSlides.length);
  };

  const addCategory = () => {
    setSaved(false);
    setContent((current) => ({
      ...current,
      categories: [
        ...current.categories,
        { title: "New Category", description: "Add description", image: "" },
      ],
    }));
    setCategoryIndex(content.categories.length);
  };

  const addGalleryPhoto = () => {
    setSaved(false);
    const nextId = content.galleryItems.length
      ? Math.max(...content.galleryItems.map((item) => item.id)) + 1
      : 1;

    setContent((current) => ({
      ...current,
      galleryItems: [
        ...current.galleryItems,
        {
          id: nextId,
          category: current.categories[0]?.title || "Gallery",
          title: "New Photo",
          image: "",
          location: "",
          description: "",
        },
      ],
    }));
    setGalleryIndex(content.galleryItems.length);
  };

  const deleteCurrent = () => {
    setSaved(false);

    if (section === "hero" && content.heroSlides.length > 1) {
      setContent((current) => ({
        ...current,
        heroSlides: current.heroSlides.filter((_, index) => index !== heroIndex),
      }));
      setHeroIndex((value) => Math.max(0, value - 1));
    }

    if (section === "categories" && content.categories.length > 1) {
      setContent((current) => ({
        ...current,
        categories: current.categories.filter((_, index) => index !== categoryIndex),
      }));
      setCategoryIndex((value) => Math.max(0, value - 1));
    }

    if (section === "gallery" && content.galleryItems.length > 1) {
      setContent((current) => ({
        ...current,
        galleryItems: current.galleryItems.filter((_, index) => index !== galleryIndex),
      }));
      setGalleryIndex((value) => Math.max(0, value - 1));
    }
  };

  const saveChanges = () => setSaved(true);

  const renderChooser = () => {
    if (section === "studio") {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
            Step 2
          </p>
          <h2 className="mt-2 font-display text-3xl text-neutral-950">
            Direct edit
          </h2>
          <p className="mt-3 text-sm leading-7 text-neutral-600">
            Studio info mate item select karvani jarur nathi. Niche direct edit karo.
          </p>
        </div>
      );
    }

    if (section === "hero") {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Step 2
              </p>
              <h2 className="mt-2 font-display text-3xl text-neutral-950">
                Choose Slide
              </h2>
            </div>
            <button
              type="button"
              onClick={addHeroSlide}
              className="rounded-full bg-neutral-950 px-4 py-2 text-sm text-white"
            >
              <PlusIcon className="h-4 w-4" />
              Add
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {content.heroSlides.map((item, index) => (
              <BigCard
                key={`${item.title}-${index}`}
                active={heroIndex === index}
                title={`Slide ${index + 1}`}
                subtitle={item.eyebrow}
                onClick={() => setHeroIndex(index)}
              />
            ))}
          </div>
        </div>
      );
    }

    if (section === "categories") {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Step 2
              </p>
              <h2 className="mt-2 font-display text-3xl text-neutral-950">
                Choose Category
              </h2>
            </div>
            <button
              type="button"
              onClick={addCategory}
              className="rounded-full bg-neutral-950 px-4 py-2 text-sm text-white"
            >
              <PlusIcon className="h-4 w-4" />
              Add
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {content.categories.map((item, index) => (
              <BigCard
                key={`${item.title}-${index}`}
                active={categoryIndex === index}
                title={item.title}
                subtitle={item.description}
                onClick={() => setCategoryIndex(index)}
              />
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
              Step 2
            </p>
            <h2 className="mt-2 font-display text-3xl text-neutral-950">
              Choose Photo
            </h2>
          </div>
          <button
            type="button"
            onClick={addGalleryPhoto}
            className="rounded-full bg-neutral-950 px-4 py-2 text-sm text-white"
          >
            <PlusIcon className="h-4 w-4" />
            Add
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {content.galleryItems.map((item, index) => (
            <BigCard
              key={item.id}
              active={galleryIndex === index}
              title={item.title}
              subtitle={item.category}
              onClick={() => setGalleryIndex(index)}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderEditor = () => {
    if (section === "studio") {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-soft">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Step 3
              </p>
              <h2 className="mt-2 font-display text-3xl text-neutral-950">
                Edit Studio Info
              </h2>
            </div>
            <button
              type="button"
              onClick={saveChanges}
              className="rounded-full bg-neutral-950 px-5 py-3 text-white"
            >
              Save
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Studio Name">
              <TextInput value={content.siteMeta.name} onChange={(e) => updateSiteMeta("name", e.target.value)} />
            </Field>
            <Field label="Short Name">
              <TextInput value={content.siteMeta.shortName} onChange={(e) => updateSiteMeta("shortName", e.target.value)} />
            </Field>
            <Field label="Phone">
              <TextInput value={content.siteMeta.phone} onChange={(e) => updateSiteMeta("phone", e.target.value)} />
            </Field>
            <Field label="WhatsApp">
              <TextInput value={content.siteMeta.whatsapp} onChange={(e) => updateSiteMeta("whatsapp", e.target.value)} />
            </Field>
            <Field label="Email">
              <TextInput value={content.siteMeta.email} onChange={(e) => updateSiteMeta("email", e.target.value)} />
            </Field>
            <Field label="Instagram URL">
              <TextInput value={content.siteMeta.instagram} onChange={(e) => updateSiteMeta("instagram", e.target.value)} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Address">
                <TextArea value={content.siteMeta.address} onChange={(e) => updateSiteMeta("address", e.target.value)} />
              </Field>
            </div>
          </div>
        </div>
      );
    }

    if (section === "hero" && activeHero) {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-soft">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Step 3
              </p>
              <h2 className="mt-2 font-display text-3xl text-neutral-950">
                Edit Slide {heroIndex + 1}
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={deleteCurrent}
                className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600"
              >
                <TrashIcon className="h-4 w-4" />
                Delete
              </button>
              <button
                type="button"
                onClick={saveChanges}
                className="rounded-full bg-neutral-950 px-5 py-3 text-white"
              >
                Save
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <UploadBox title={`Slide ${heroIndex + 1}`} image={activeHero.image} onUpload={(value) => updateHero("image", value)} />
            <div className="grid gap-5">
              <Field label="Eyebrow">
                <TextInput value={activeHero.eyebrow} onChange={(e) => updateHero("eyebrow", e.target.value)} />
              </Field>
              <Field label="Title">
                <TextArea value={activeHero.title} onChange={(e) => updateHero("title", e.target.value)} />
              </Field>
              <Field label="Description">
                <TextArea value={activeHero.text} onChange={(e) => updateHero("text", e.target.value)} />
              </Field>
            </div>
          </div>
        </div>
      );
    }

    if (section === "categories" && activeCategory) {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-soft">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Step 3
              </p>
              <h2 className="mt-2 font-display text-3xl text-neutral-950">
                Edit {activeCategory.title}
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={deleteCurrent}
                className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600"
              >
                <TrashIcon className="h-4 w-4" />
                Delete
              </button>
              <button
                type="button"
                onClick={saveChanges}
                className="rounded-full bg-neutral-950 px-5 py-3 text-white"
              >
                Save
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <UploadBox title={activeCategory.title} image={activeCategory.image} onUpload={(value) => updateCategory("image", value)} />
            <div className="grid gap-5">
              <Field label="Category Name">
                <TextInput value={activeCategory.title} onChange={(e) => updateCategory("title", e.target.value)} />
              </Field>
              <Field label="Description">
                <TextArea value={activeCategory.description} onChange={(e) => updateCategory("description", e.target.value)} />
              </Field>
            </div>
          </div>
        </div>
      );
    }

    if (section === "gallery" && activeGallery) {
      return (
        <div className="rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-soft">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Step 3
              </p>
              <h2 className="mt-2 font-display text-3xl text-neutral-950">
                Edit {activeGallery.title}
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={deleteCurrent}
                className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600"
              >
                <TrashIcon className="h-4 w-4" />
                Delete
              </button>
              <button
                type="button"
                onClick={saveChanges}
                className="rounded-full bg-neutral-950 px-5 py-3 text-white"
              >
                Save
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <UploadBox title={activeGallery.title} image={activeGallery.image} onUpload={(value) => updateGallery("image", value)} />
            <div className="grid gap-5">
              <Field label="Photo Title">
                <TextInput value={activeGallery.title} onChange={(e) => updateGallery("title", e.target.value)} />
              </Field>
              <Field label="Category">
                <select
                  value={activeGallery.category}
                  onChange={(e) => updateGallery("category", e.target.value)}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-brand-300"
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Location">
                <TextInput value={activeGallery.location || ""} onChange={(e) => updateGallery("location", e.target.value)} />
              </Field>
              <Field label="Short Description">
                <TextArea value={activeGallery.description || ""} onChange={(e) => updateGallery("description", e.target.value)} />
              </Field>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      <SEO
        title="Admin Panel | THE PHOTOCLICK STUDIO"
        description="Manage studio information and photos for THE PHOTOCLICK STUDIO."
      />

      <section className="bg-[#f6f2ea] text-neutral-950">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-400">
            Admin Panel
          </p>
          <h1 className="mt-4 font-display text-5xl text-neutral-950">
            Simple step-by-step admin
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-600">
            Left ma menu, center ma big cards, ane ek time ma ekaj kaam: choose section, choose item, edit, save.
          </p>

          {saved ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
              Changes saved successfully.
            </div>
          ) : null}

          <div className="mt-10 grid gap-8 lg:grid-cols-[250px_1fr]">
            <aside className="rounded-[2rem] border border-neutral-200 bg-white p-5 shadow-soft lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
                Menu
              </p>
              <div className="mt-5 space-y-3">
                {sections.map((item) => (
                  <MenuButton
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    active={section === item.id}
                    onClick={() => setSection(item.id)}
                  />
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    resetContent();
                    setSaved(true);
                    setHeroIndex(0);
                    setCategoryIndex(0);
                    setGalleryIndex(0);
                  }}
                  className="w-full rounded-full border border-neutral-300 bg-neutral-50 px-5 py-3 text-sm text-neutral-700"
                >
                  Reset Default
                </button>
              </div>
            </aside>

            <div className="space-y-8">
              {renderChooser()}
              {renderEditor()}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
