/**
 * Faith Real Apparel - Premium Motion & Interaction System
 * Lightweight, zero-dependency, GPU-accelerated scroll reveals & micro-interactions.
 * Respects prefers-reduced-motion for accessibility.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Check if reduced motion is requested by user
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesignMode = (window.Shopify && window.Shopify.designMode) || document.documentElement.classList.contains('shopify-design-mode');

  /* --------------------------------------------------------------------------
     1. Scroll Reveal System (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function revealAll(scope = document) {
    const elements = scope.querySelectorAll('.faith-reveal, [data-faith-reveal]');
    elements.forEach(el => el.classList.add('is-revealed'));
  }

  const revealElements = document.querySelectorAll('.faith-reveal, [data-faith-reveal]');
  
  if (revealElements.length > 0) {
    if (isDesignMode || prefersReducedMotion || !('IntersectionObserver' in window)) {
      // Immediately reveal all elements if in theme editor, reduced motion, or unsupported
      revealAll(document);
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target); // Trigger once only
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -30px 0px',
        threshold: 0.08
      });

      revealElements.forEach(el => revealObserver.observe(el));
    }
  }

  // Shopify Theme Editor Section Lifecycle Events
  if (isDesignMode) {
    document.addEventListener('shopify:section:load', (e) => {
      revealAll(e.target);
    });
    document.addEventListener('shopify:section:select', (e) => {
      revealAll(e.target);
    });
    document.addEventListener('shopify:block:select', (e) => {
      revealAll(e.target);
    });
  }

  /* --------------------------------------------------------------------------
     2. Hero Desktop Scroll Micro-Motion (Subtle 15-20px vertical parallax)
     -------------------------------------------------------------------------- */
  const heroMedia = document.querySelector('.faith-hero__bg-img, .faith-hero__img');
  const heroSection = document.querySelector('.faith-hero-banner');
  const isDesktop = window.innerWidth >= 990;

  if (heroMedia && heroSection && isDesktop && !prefersReducedMotion) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.pageYOffset || document.documentElement.scrollTop;
          const heroHeight = heroSection.offsetHeight;

          if (scrollY <= heroHeight) {
            // Subtle translation clamped to max 20px
            const translateY = (scrollY / heroHeight) * 20;
            heroMedia.style.transform = `scale(1) translateY(${translateY.toFixed(1)}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     3. Header Scroll Behavior (Subtle depth on scroll)
     -------------------------------------------------------------------------- */
  const headerWrapper = document.querySelector('.header-wrapper, .section-header');
  if (headerWrapper) {
    let isScrolled = false;

    const handleHeaderScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollY > 30 && !isScrolled) {
        headerWrapper.classList.add('faith-header--scrolled');
        isScrolled = true;
      } else if (scrollY <= 30 && isScrolled) {
        headerWrapper.classList.remove('faith-header--scrolled');
        isScrolled = false;
      }
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
  }

  /* --------------------------------------------------------------------------
     3. FAITH HEADER - PREMIUM MEGA MENU & MOBILE DRAWER SYSTEM
     -------------------------------------------------------------------------- */

  // --- Mega Menu ---
  const shopBtn = document.getElementById('FaithNavShopBtn');
  const megaMenu = document.getElementById('FaithMegaMenu');
  const shopNavItem = document.getElementById('FaithNavShopItem');

  let megaCloseTimer = null;

  function openMegaMenu() {
    if (!megaMenu || !shopBtn) return;
    clearTimeout(megaCloseTimer);
    megaMenu.classList.add('is-open');
    megaMenu.setAttribute('aria-hidden', 'false');
    shopBtn.classList.add('is-open');
    shopBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMegaMenu() {
    if (!megaMenu || !shopBtn) return;
    megaCloseTimer = setTimeout(() => {
      megaMenu.classList.remove('is-open');
      megaMenu.setAttribute('aria-hidden', 'true');
      shopBtn.classList.remove('is-open');
      shopBtn.setAttribute('aria-expanded', 'false');
    }, 80); // tiny delay to allow mouse to move to menu without flicker
  }

  function cancelMegaClose() {
    clearTimeout(megaCloseTimer);
  }

  if (shopBtn && megaMenu && shopNavItem) {
    // Hover on shop button – open
    shopNavItem.addEventListener('mouseenter', openMegaMenu);
    shopNavItem.addEventListener('mouseleave', closeMegaMenu);

    // Hover on mega menu – keep open
    megaMenu.addEventListener('mouseenter', cancelMegaClose);
    megaMenu.addEventListener('mouseleave', closeMegaMenu);

    // Click to toggle (keyboard/touch)
    shopBtn.addEventListener('click', () => {
      if (megaMenu.classList.contains('is-open')) {
        closeMegaMenu();
      } else {
        openMegaMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && megaMenu.classList.contains('is-open')) {
        closeMegaMenu();
        shopBtn.focus();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (
        megaMenu.classList.contains('is-open') &&
        !megaMenu.contains(e.target) &&
        !shopNavItem.contains(e.target)
      ) {
        closeMegaMenu();
      }
    });
  }

  // --- Desktop Gifts Dropdown ---
  const giftsBtn = document.getElementById('FaithNavGiftsBtn');
  const giftsDropdown = document.getElementById('FaithGiftsDropdown');
  const giftsNavItem = document.getElementById('FaithNavGiftsItem');

  let giftsCloseTimer = null;

  function openGiftsDropdown() {
    if (!giftsDropdown || !giftsBtn) return;
    clearTimeout(giftsCloseTimer);
    giftsDropdown.classList.add('is-open');
    giftsDropdown.setAttribute('aria-hidden', 'false');
    giftsBtn.classList.add('is-open');
    giftsBtn.setAttribute('aria-expanded', 'true');
  }

  function closeGiftsDropdown() {
    if (!giftsDropdown || !giftsBtn) return;
    giftsCloseTimer = setTimeout(() => {
      giftsDropdown.classList.remove('is-open');
      giftsDropdown.setAttribute('aria-hidden', 'true');
      giftsBtn.classList.remove('is-open');
      giftsBtn.setAttribute('aria-expanded', 'false');
    }, 80);
  }

  function cancelGiftsClose() {
    clearTimeout(giftsCloseTimer);
  }

  if (giftsBtn && giftsDropdown && giftsNavItem) {
    giftsNavItem.addEventListener('mouseenter', openGiftsDropdown);
    giftsNavItem.addEventListener('mouseleave', closeGiftsDropdown);
    giftsDropdown.addEventListener('mouseenter', cancelGiftsClose);
    giftsDropdown.addEventListener('mouseleave', closeGiftsDropdown);

    giftsBtn.addEventListener('click', (e) => {
      // If clicking on larger screen, allow toggling or navigation
      if (window.innerWidth >= 990 && !giftsDropdown.classList.contains('is-open')) {
        e.preventDefault();
        openGiftsDropdown();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && giftsDropdown.classList.contains('is-open')) {
        closeGiftsDropdown();
        giftsBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        giftsDropdown.classList.contains('is-open') &&
        !giftsDropdown.contains(e.target) &&
        !giftsNavItem.contains(e.target)
      ) {
        closeGiftsDropdown();
      }
    });
  }

  // --- Mobile Drawer ---
  const mobileMenuTrigger = document.getElementById('FaithMobileMenuTrigger');
  const mobileDrawer = document.getElementById('FaithMobileDrawer');
  const drawerBackdrop = document.getElementById('FaithDrawerBackdrop');
  const drawerCloseBtn = document.getElementById('FaithDrawerCloseBtn');
  const drawerSubCloseBtn = document.getElementById('FaithDrawerSubCloseBtn');
  const drawerGiftsCloseBtn = document.getElementById('FaithDrawerGiftsCloseBtn');
  const drawerShopTrigger = document.getElementById('FaithDrawerShopTrigger');
  const drawerGiftsTrigger = document.getElementById('FaithDrawerGiftsTrigger');
  const drawerBackBtn = document.getElementById('FaithDrawerBackBtn');
  const drawerGiftsBackBtn = document.getElementById('FaithDrawerGiftsBackBtn');
  const drawerPrimaryView = document.getElementById('FaithDrawerViewPrimary');
  const drawerShopView = document.getElementById('FaithDrawerViewShop');
  const drawerGiftsView = document.getElementById('FaithDrawerViewGifts');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileMenuTrigger) mobileMenuTrigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Focus the close button
    setTimeout(() => {
      if (drawerCloseBtn) drawerCloseBtn.focus();
    }, 400);
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileMenuTrigger) mobileMenuTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Reset to primary view
    setTimeout(() => {
      showPrimaryView();
    }, 380);
  }

  function showPrimaryView() {
    if (drawerPrimaryView) {
      drawerPrimaryView.classList.remove('is-hidden');
      drawerPrimaryView.removeAttribute('aria-hidden');
    }
    if (drawerShopView) {
      drawerShopView.classList.remove('is-visible');
      drawerShopView.setAttribute('aria-hidden', 'true');
    }
    if (drawerGiftsView) {
      drawerGiftsView.classList.remove('is-visible');
      drawerGiftsView.setAttribute('aria-hidden', 'true');
    }
  }

  function showShopSubmenu() {
    if (drawerPrimaryView) {
      drawerPrimaryView.classList.add('is-hidden');
      drawerPrimaryView.setAttribute('aria-hidden', 'true');
    }
    if (drawerGiftsView) {
      drawerGiftsView.classList.remove('is-visible');
      drawerGiftsView.setAttribute('aria-hidden', 'true');
    }
    if (drawerShopView) {
      drawerShopView.classList.add('is-visible');
      drawerShopView.removeAttribute('aria-hidden');
    }

    setTimeout(() => {
      if (drawerBackBtn) drawerBackBtn.focus();
    }, 360);
  }

  function showGiftsSubmenu() {
    if (drawerPrimaryView) {
      drawerPrimaryView.classList.add('is-hidden');
      drawerPrimaryView.setAttribute('aria-hidden', 'true');
    }
    if (drawerShopView) {
      drawerShopView.classList.remove('is-visible');
      drawerShopView.setAttribute('aria-hidden', 'true');
    }
    if (drawerGiftsView) {
      drawerGiftsView.classList.add('is-visible');
      drawerGiftsView.removeAttribute('aria-hidden');
    }

    setTimeout(() => {
      if (drawerGiftsBackBtn) drawerGiftsBackBtn.focus();
    }, 360);
  }

  if (mobileMenuTrigger) {
    mobileMenuTrigger.addEventListener('click', openDrawer);
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }

  if (drawerSubCloseBtn) {
    drawerSubCloseBtn.addEventListener('click', closeDrawer);
  }

  if (drawerGiftsCloseBtn) {
    drawerGiftsCloseBtn.addEventListener('click', closeDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }

  if (drawerShopTrigger) {
    drawerShopTrigger.addEventListener('click', showShopSubmenu);
  }

  if (drawerGiftsTrigger) {
    drawerGiftsTrigger.addEventListener('click', showGiftsSubmenu);
  }

  if (drawerBackBtn) {
    drawerBackBtn.addEventListener('click', showPrimaryView);
  }

  if (drawerGiftsBackBtn) {
    drawerGiftsBackBtn.addEventListener('click', showPrimaryView);
  }

  // Mobile Accordion Toggles
  document.querySelectorAll('.faith-mobile-drawer__accordion-toggle').forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const accordionItem = toggle.closest('.faith-mobile-drawer__item--accordion');
      if (!accordionItem) return;
      const isExpanded = accordionItem.classList.contains('is-expanded');
      accordionItem.classList.toggle('is-expanded');
      toggle.setAttribute('aria-expanded', !isExpanded);
    });
  });

  // Close drawer on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
      if (mobileMenuTrigger) mobileMenuTrigger.focus();
    }
  });

  // Close drawer when any nav link inside it is clicked
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* --------------------------------------------------------------------------
     4. REAL-TIME CART & FREE SHIPPING SYNCHRONIZER (DEBOUNCED)
     -------------------------------------------------------------------------- */
  let cartSyncTimer = null;
  window.faithSyncCartState = function(immediate = false) {
    clearTimeout(cartSyncTimer);
    const executeSync = () => {
      fetch('/cart.js')
        .then(res => res.json())
        .then(cart => {
          // 1. Update Header Shopping Bag Count Bubble
          const cartLink = document.getElementById('cart-icon-bubble');
          if (cartLink) {
            let countBubble = cartLink.querySelector('.cart-count-bubble');
            if (cart.item_count > 0) {
              if (!countBubble) {
                countBubble = document.createElement('div');
                countBubble.className = 'cart-count-bubble';
                cartLink.appendChild(countBubble);
              }
              countBubble.innerHTML = `<span aria-hidden="true">${cart.item_count}</span><span class="visually-hidden">Items in cart: ${cart.item_count}</span>`;
              countBubble.style.display = 'flex';
            } else if (countBubble) {
              countBubble.style.display = 'none';
            }
          }

          // 2. Update Free Shipping Progress Bar (PDP section — threshold from section settings)
          const shippingWrapper = document.querySelector('.faith-shipping-progress-wrapper');
          if (shippingWrapper) {
            const thresholdCents = parseInt(shippingWrapper.dataset.thresholdCents, 10) || 10000;
            const totalCents = cart.total_price;
            const msgEl = document.getElementById('FaithShippingMessage');
            const barEl = document.getElementById('FaithShippingBar');

            if (totalCents >= thresholdCents) {
              if (msgEl) msgEl.innerHTML = '🎉 You\'ve unlocked <span class="faith-shipping-card__highlight">FREE U.S. Shipping!</span>';
              if (barEl) {
                barEl.style.setProperty('width', '100%', 'important');
                barEl.style.setProperty('background-color', '#4A6B82', 'important');
              }
            } else {
              const remaining = thresholdCents - totalCents;
              const remainingFormatted = (remaining / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
              let percent = Math.round((totalCents / thresholdCents) * 100);
              if (percent < 5 && totalCents > 0) percent = 5;

              if (msgEl) msgEl.innerHTML = `You're <span class="faith-shipping-card__highlight">${remainingFormatted}</span> away from free U.S. shipping!`;
              if (barEl) {
                barEl.style.setProperty('width', percent + '%', 'important');
                barEl.style.setProperty('background-color', '#4A6B82', 'important');
              }
            }
          }

          // 3. Cart drawer + cart page free-shipping progress ($100)
          if (typeof window.faithUpdateCartFreeShipping === 'function') {
            window.faithUpdateCartFreeShipping(cart);
          }
        })
        .catch(e => console.error('Cart sync error:', e));
    };

    if (immediate) {
      executeSync();
    } else {
      cartSyncTimer = setTimeout(executeSync, 80);
    }
  };

  window.faithFormatMoneyCents = function (cents, currencyCode) {
    const amount = (Number(cents) || 0) / 100;
    const code = currencyCode || (window.Shopify && Shopify.currency && Shopify.currency.active) || 'USD';
    try {
      if (typeof Shopify !== 'undefined' && typeof Shopify.formatMoney === 'function' && window.theme && theme.moneyFormat) {
        return Shopify.formatMoney(cents, theme.moneyFormat);
      }
    } catch (e) { /* fall through */ }
    try {
      return amount.toLocaleString(undefined, { style: 'currency', currency: code });
    } catch (e2) {
      return '$' + amount.toFixed(2);
    }
  };

  window.faithUpdateCartFreeShipping = function (cart) {
    if (!cart) return;
    const totalCents = Number(cart.total_price) || 0;
    const itemCount = Number(cart.item_count) || 0;
    const currency = cart.currency || (window.Shopify && Shopify.currency && Shopify.currency.active) || 'USD';
    const nodes = document.querySelectorAll('[data-faith-cart-fs]');

    nodes.forEach((root) => {
      if (itemCount <= 0) {
        root.hidden = true;
        return;
      }
      root.hidden = false;

      const thresholdCents = parseInt(root.dataset.thresholdCents, 10) || 10000;
      const thresholdNumber = root.dataset.thresholdNumber || '100';
      const unlocked = totalCents >= thresholdCents;
      const remaining = Math.max(thresholdCents - totalCents, 0);
      let percent = thresholdCents > 0 ? Math.round((totalCents / thresholdCents) * 100) : 0;
      if (percent > 100) percent = 100;
      if (percent < 0) percent = 0;
      if (!unlocked && totalCents > 0 && percent < 5) percent = 5;

      root.dataset.cartTotalCents = String(totalCents);
      root.dataset.unlocked = unlocked ? 'true' : 'false';

      const msgEl = root.querySelector('[data-faith-cart-fs-message]');
      const fillEl = root.querySelector('[data-faith-cart-fs-fill]');
      const trackEl = root.querySelector('[data-faith-cart-fs-track]');
      const goalEl = root.querySelector('[data-faith-cart-fs-goal]');

      if (msgEl) {
        if (unlocked) {
          msgEl.innerHTML = 'You\'ve unlocked <span class="faith-cart-fs__highlight">FREE U.S. Shipping!</span>';
        } else {
          const money = window.faithFormatMoneyCents(remaining, currency);
          msgEl.innerHTML =
            'You\'re <span class="faith-cart-fs__highlight" data-faith-cart-fs-amount>' +
            money +
            '</span> away from free U.S. shipping!';
        }
      }

      if (fillEl) {
        fillEl.style.setProperty('width', percent + '%', 'important');
        fillEl.style.setProperty('background-color', '#4A6B82', 'important');
        fillEl.classList.toggle('faith-cart-fs__fill--unlocked', unlocked);
      }

      if (trackEl) {
        trackEl.setAttribute('aria-valuenow', String(Math.min(percent, 100)));
      }

      if (goalEl) {
        goalEl.textContent = '$' + thresholdNumber;
      }

      root.setAttribute('data-progress-percent', String(Math.min(percent, 100)));
    });
  };

  // Initial sync on page load (immediate)
  window.faithSyncCartState(true);

  // Subscribe to Dawn's PubSub cart updates if available
  if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined' && PUB_SUB_EVENTS.cartUpdate) {
    subscribe(PUB_SUB_EVENTS.cartUpdate, (event) => {
      if (event && event.cartData && typeof window.faithUpdateCartFreeShipping === 'function') {
        window.faithUpdateCartFreeShipping(event.cartData);
      }
      setTimeout(window.faithSyncCartState, 50);
    });
  }

  // Intercept AJAX Cart requests (fetch)
  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const response = await originalFetch.apply(this, args);
    const url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url ? args[0].url : '');
    if (url && (url.includes('/cart/add') || url.includes('/cart/change') || url.includes('/cart/clear') || url.includes('/cart/update'))) {
      setTimeout(window.faithSyncCartState, 150);
    }
    return response;
  };

  // Listen to custom cart events and form submit
  document.addEventListener('cart:updated', window.faithSyncCartState);
  document.addEventListener('submit', (e) => {
    if (e.target && e.target.action && e.target.action.includes('/cart/add')) {
      setTimeout(window.faithSyncCartState, 400);
    }
  });

});

