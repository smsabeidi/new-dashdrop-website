/* global React, useTweaks, TweaksPanel, TweakSection, TweakSlider, TweakColor, TweakRadio */
// Tweaks for the DashDrop home page.
// Drives CSS custom properties on :root so it works with the vanilla-JS page.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "arVeh": 1.0,
  "arHowto": 0.82,
  "arCity": 1.1,
  "arPrinciple": 0.95,
  "cardRadius": 18,
  "accent": "#0191ff",
  "heroHeight": 100,
  "maxWidth": 1240
}/*EDITMODE-END*/;

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--ar-veh', String(t.arVeh));
    r.setProperty('--ar-howto', String(t.arHowto));
    r.setProperty('--ar-city', String(t.arCity));
    r.setProperty('--ar-principle', String(t.arPrinciple));
    r.setProperty('--card-radius', t.cardRadius + 'px');
    r.setProperty('--lime', t.accent);
    r.setProperty('--hero-h', t.heroHeight + 'vh');
    r.setProperty('--maxw', t.maxWidth + 'px');
  }, [t]);

  // Slider shows "taller ⇄ shorter": value is the height multiplier (%),
  // converted to an aspect-ratio (width / height). 100 = design default.
  const ratioControl = (label, key, base) => (
    <TweakSlider
      label={label}
      value={Math.round((base / t[key]) * 100)}
      min={70} max={150} step={5} unit="%"
      onChange={(v) => setTweak(key, +(base / (v / 100)).toFixed(3))}
    />
  );

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Image height" />
      {ratioControl('Vehicles', 'arVeh', 1.0)}
      {ratioControl('How to DashDrop', 'arHowto', 0.82)}
      {ratioControl('Cities', 'arCity', 1.1)}
      {ratioControl('Principles', 'arPrinciple', 0.95)}

      <TweakSection label="Style" />
      <TweakSlider label="Card corners" value={t.cardRadius} min={0} max={40} unit="px"
                   onChange={(v) => setTweak('cardRadius', v)} />
      <TweakColor label="Accent" value={t.accent}
                  options={['#0191ff', '#00dd02', '#ff5a36', '#7a5ae0', '#111111']}
                  onChange={(v) => setTweak('accent', v)} />

      <TweakSection label="Layout" />
      <TweakSlider label="Hero height" value={t.heroHeight} min={70} max={100} unit="vh"
                   onChange={(v) => setTweak('heroHeight', v)} />
      <TweakSlider label="Content width" value={t.maxWidth} min={1080} max={1440} step={20} unit="px"
                   onChange={(v) => setTweak('maxWidth', v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<TweaksApp />);
