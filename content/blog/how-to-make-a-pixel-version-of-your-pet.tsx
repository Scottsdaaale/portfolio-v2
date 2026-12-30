export default function HowToMakeAPixelVersionOfYourPet() {
  return (
    <div>
      <p>
        I have a <a href="/blog/i-put-my-cat-on-both-of-my-tvs">pixel version of my cat</a> on my TVs, my phone, and my computer. This is how to make one of your own pet, even if you&apos;ve never written code.
      </p>

      <p>
        You&apos;ll start from a small web page I made for this. It has one room and one cat, who walks around, sits, naps, and likes being petted. Click him:
      </p>

      <iframe
        src="/pixel-pet.html"
        title="A pixel cat in a small room. Click to pet him."
        loading="lazy"
        style={{ display: 'block', width: '100%', aspectRatio: '16 / 10', border: 0, borderRadius: 14, margin: '1.8em 0' }}
      />

      <p>
        <a href="/pixel-pet.html" download="pixel-pet.html">Download the starter page</a>. It&apos;s one file with nothing to install. Double-click it and it opens in your browser. By the end, that cat will be your pet.
      </p>

      <h3>What You Need</h3>

      <ul>
        <li>A few photos of your pet</li>
        <li>An AI chat that can look at pictures. I use <a href="https://claude.ai" target="_blank" rel="noopener noreferrer">Claude</a>.</li>
        <li>A plain text editor. Notepad is fine. On a Mac, set TextEdit to plain text first (Format, then Make Plain Text).</li>
      </ul>

      <h3>1. Take Four Photos</h3>

      <p>
        Get the face straight on, the left side, the right side, and your pet sitting the way they normally sit. Use daylight, and get down to their height.
      </p>

      <p>
        Then write down the three things that make your pet look like your pet: a white chest, one dark ear, a crooked tail. The drawing is only about 30 pixels wide, so three details is about all that fits.
      </p>

      <h3>2. See How the Drawing Works</h3>

      <p>
        Open the starter page in your text editor. Near the top is the cat, drawn in letters. Each letter is one pixel, and a list above it says which color each letter is. Here&apos;s a heart done the same way:
      </p>

      <pre><code>{`const COLORS = {
  O: "#2E1E28",   // outline
  R: "#E0484F",   // red
};

const HEART = [
  ".OO.OO.",
  "ORRORRO",
  "ORRRRRO",
  ".ORRRO.",
  "..ORO..",
  "...O...",
];`}</code></pre>

      <p>
        Dots are see-through. Change an R to an O, save the file, refresh the page, and that pixel turns dark. That&apos;s all pixel art is here, and it&apos;s why AI can help: the picture is just text.
      </p>

      <h3>3. Change the Colors First</h3>

      <p>
        If your pet is a cat, new colors might get you most of the way. Attach your photos and the starter page to a new chat and paste this:
      </p>

      <pre><code>{`These are photos of my pet, and a web page with a pixel art cat.

Change only the COLORS list so the cat matches my pet's fur, nose,
and eyes. Keep the outline dark. Don't change the drawings yet.

Give me the whole COLORS list so I can paste it in.`}</code></pre>

      <p>
        Swap in the new list, change <code>NAME</code> to your pet&apos;s name, save, and refresh.
      </p>

      <h3>4. Redraw the Sitting Pose</h3>

      <p>
        Do one drawing before you touch the others. Sitting is the best one to start with because it shows the face. Fill in your three details:
      </p>

      <pre><code>{`Now redraw only the SIT drawing so it looks like my pet.

The three things that matter most:
1. (a white chest)
2. (one dark ear)
3. (a short tail)

Rules:
- Same style: one letter per pixel, a dark outline all the way around
- Every row must be the same length
- Keep it close to 35 wide and 26 tall
- Only use letters that are in COLORS. Add a color if you need one.

Give me the whole SIT list.`}</code></pre>

      <p>
        For a dog, a rabbit, or anything else that isn&apos;t a cat, say so in the first line, and ask for the ears, nose, and tail to change shape.
      </p>

      <h3>5. Fix It by Pointing at It</h3>

      <p>
        The first try will probably look a bit wrong. That&apos;s normal. Take a screenshot of the page, put it in the chat next to your photo, and say what&apos;s off, one thing at a time:
      </p>

      <ul>
        <li>&quot;The ears are too tall. Make them two rows shorter.&quot;</li>
        <li>&quot;The eyes are too close together. Move each one out by one pixel.&quot;</li>
        <li>&quot;The stripes look like noise. Use three thick ones instead.&quot;</li>
      </ul>

      <p>
        &quot;Make it cuter&quot; doesn&apos;t give it much to go on. Counting pixels does. For the last few, it&apos;s often quicker to change the letters yourself.
      </p>

      <h3>6. Match the Other Poses</h3>

      <p>
        Once sitting looks right, everything else copies from it:
      </p>

      <pre><code>{`The SIT drawing is final. Redraw BLINK, HAPPY, NAP, and the four WALK
drawings to match it: same colors, same markings, same head.

BLINK and HAPPY should be SIT with only the eyes changed.
The four WALK drawings are side views facing left. Only the legs
should move between them.

Check that every row in a drawing is the same length.`}</code></pre>

      <p>
        If your pet jitters while walking, the body is moving between the four drawings. Ask for them again and say the head and body have to be identical in all four.
      </p>

      <h3>7. Add Something Only Your Pet Does</h3>

      <p>
        This is the best part. My cat goes under the bed, so pixel Miso does too. Pick one real habit and describe it like you would to a friend:
      </p>

      <pre><code>{`Add a new behavior. About once every few minutes, my dog spins in
three circles before he lies down for a nap. Use the drawings we
already have if you can. Give me the whole file.`}</code></pre>

      <p>
        Add one habit at a time, and keep a copy of the last version that worked. You can change the room the same way.
      </p>

      <h3>Put It on Your Phone and TV</h3>

      <p>
        On your computer, you&apos;re done. Open the file and press F11 on Windows to fill the screen.
      </p>

      <p>
        Other screens need the page to have a web address. Any host for simple websites will do, and <a href="https://docs.github.com/en/pages/quickstart" target="_blank" rel="noopener noreferrer">GitHub Pages</a> is free. Name the file <code>index.html</code> when you upload it. Anyone with the address can see it, so leave out anything private.
      </p>

      <ul>
        <li><strong>Phone:</strong> open the address, then choose Add to Home Screen from the browser&apos;s share or menu button.</li>
        <li><strong>TV:</strong> open the address in the TV&apos;s web browser if it has one. If it doesn&apos;t, mirror your phone or computer to it.</li>
      </ul>

      <p>
        Each screen gets its own copy of your pet this way. Mine is the same cat everywhere because a small server at home keeps track of him, and <a href="/blog/i-put-my-cat-on-both-of-my-tvs">the story of building Miso</a> covers how that works. I&apos;d save it for last.
      </p>

      <p>
        If you make one, I&apos;d love to see it. Tell me about your pet in the <a href="#contact">contact section</a>.
      </p>
    </div>
  );
}
