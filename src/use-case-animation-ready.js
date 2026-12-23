import { useEffect, useRef, useState } from 'react';

export function useCaseAnimationReady(backgroundUrl) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const illustration = ref.current;
    const images = [...illustration.querySelectorAll('img')];
    if (backgroundUrl) {
      const background = new Image();
      background.src = backgroundUrl;
      images.push(background);
    }

    let active = true;
    let visible = false;
    let decoded = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      startIfReady();
    }, { threshold: .15 });

    function startIfReady() {
      if (!active || !visible || !decoded) return;
      observer.disconnect();
      setReady(true);
    }

    observer.observe(illustration);
    Promise.all(images.map(image => image.decode())).then(() => {
      decoded = true;
      startIfReady();
    }, () => {
      // An incomplete set of frames leaves the cover visible.
      observer.disconnect();
    });

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [backgroundUrl]);

  return [ref, ready];
}
