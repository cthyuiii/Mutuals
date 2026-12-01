export function Guide() {
  return (
    <section className="guide" id="guide" aria-labelledby="guide-title">
      <h2 id="guide-title">Get your data from Instagram</h2>
      <p className="lede">
        Instagram has no public API that lists who follows you, and apps that ask for your password can get your account
        locked. So Mutuals uses the copy of your data that Instagram gives you on request. It's free, it's official, and
        for just your followers it's usually ready in a few minutes.
      </p>

      <ol className="steps">
        <li>
          <h3>Open Accounts Center</h3>
          <p>
            In the Instagram app, go to your profile and tap the <b>menu</b> (three lines, top right), then{' '}
            <b>Accounts Center</b>. On a computer it's under <b>More → Settings → Accounts Center</b>.
          </p>
        </li>
        <li>
          <h3>Start an export</h3>
          <p>
            Tap <b>Your information and permissions → Export your information → Create export</b>. Choose your Instagram
            profile, then <b>Export to device</b>.
          </p>
        </li>
        <li>
          <h3>Pick only followers and following</h3>
          <p>
            Tap <b>Customize information</b>, clear everything, and tick only <b>Followers and following</b> (it's under{' '}
            <b>Connections</b>). Everything else makes the file bigger and slower without helping.
          </p>
        </li>
        <li>
          <h3>Set the options</h3>
          <dl className="settings">
            <dt>Date range</dt>
            <dd>All time</dd>
            <dt>Format</dt>
            <dd>JSON (HTML works too)</dd>
          </dl>
          <p>
            Then tap <b>Start export</b>. Instagram may ask for your password here. That's Instagram checking it's you;
            Mutuals never asks for it.
          </p>
        </li>
        <li>
          <h3>Download it when it's ready</h3>
          <p>
            You'll get an email or notification. Go back to <b>Export your information</b> and tap <b>Download</b>. The
            link expires after a few days.
          </p>
        </li>
        <li>
          <h3>Add the .zip here</h3>
          <p>
            No need to unzip it. If you already did, choose <code>following.json</code> and every{' '}
            <code>followers_1.json</code>, <code>followers_2.json</code>… file from the{' '}
            <code>connections/<wbr />followers_and_following</code> folder instead.
          </p>
        </li>
      </ol>
      <p className="aside">Menu names can differ a little between app versions and countries.</p>

      <h2 className="faq-title">Questions</h2>
      <div className="faq">
        <details>
          <summary>Does my data get uploaded anywhere?</summary>
          <p>
            No. The file is read by this browser tab and never leaves your device. Nothing is stored, so refreshing the
            page forgets everything. You can even load the page, turn off Wi-Fi, and it still works.
          </p>
        </details>
        <details>
          <summary>Why can't I just log in with Instagram?</summary>
          <p>
            Instagram's official API only serves business and creator tools and doesn't return who follows you. Sites
            that ask for your username and password log in as you behind the scenes, which breaks Instagram's rules and
            can get your account restricted.
          </p>
        </details>
        <details>
          <summary>Someone's listed who does follow me. Why?</summary>
          <p>
            The export is a snapshot from when you requested it. People who changed their username, or deactivated and
            came back since, can show up on the wrong side. Request a fresh export to re-check.
          </p>
        </details>
        <details>
          <summary>Why don't the totals match my profile?</summary>
          <p>
            Your profile counts and the export are taken at different times, and accounts that are deactivated or
            restricted can be counted differently. A small gap is normal.
          </p>
        </details>
      </div>
    </section>
  )
}
