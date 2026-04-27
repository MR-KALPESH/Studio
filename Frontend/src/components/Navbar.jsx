import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom";
import { navigation } from "../data/siteData";
import { useSiteContent } from "../context/SiteContentContext";

const linkClass = ({ isActive }) =>
  `transition ${isActive ? "text-brand-400" : "text-neutral-200 hover:text-white"}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { content } = useSiteContent();
  const { siteMeta } = content;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-neutral-950/90 shadow-soft backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <NavLink
            to="/"
            className="max-w-[190px] text-sm text-white sm:max-w-none"
          >
            <span className="block font-display text-xl tracking-[0.2em] text-brand-300">
              {siteMeta.shortName}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.32em] text-neutral-400">
              CAPTURE YOUR MOST BEAUTIFUL MEMORIES
            </span>
          </NavLink>

          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) =>
              item.highlight ? (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="btn-primary text-sm"
                >
                  {item.label}
                </NavLink>
              ) : (
                <NavLink key={item.path} to={item.path} className={linkClass}>
                  {item.label}
                </NavLink>
              ),
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full border border-white/15 p-2 text-white lg:hidden"
            aria-label="Open menu"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <Transition appear show={open} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-[60] lg:hidden"
          onClose={setOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-start justify-end">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-200"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="ease-in duration-150"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="min-h-screen w-full max-w-sm border-l border-white/10 bg-neutral-950 px-6 py-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-lg tracking-[0.2em] text-brand-300">
                        {siteMeta.shortName}
                      </p>
                      <p className="text-xs uppercase tracking-[0.32em] text-neutral-500">
                        Luxury photo studio
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-full border border-white/15 p-2 text-white"
                      aria-label="Close menu"
                    >
                      <XMarkIcon className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="mt-10 space-y-5">
                    {navigation.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `block text-base ${isActive ? "text-brand-400" : "text-neutral-200"}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>

                  <div className="glass-panel mt-10 p-5">
                    <p className="text-xs uppercase tracking-[0.32em] text-brand-300">
                      Call us
                    </p>
                    <a
                      href={`tel:${siteMeta.phone}`}
                      className="mt-3 block text-lg text-white"
                    >
                      {siteMeta.phone}
                    </a>
                    <a
                      href={`mailto:${siteMeta.email}`}
                      className="mt-1 block text-sm text-neutral-400"
                    >
                      {siteMeta.email}
                    </a>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
