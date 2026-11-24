export default function IBuiltABotThatReviewsMySavedReels() {
  return (
    <div>
      <p>
        I have a problem. I see a reel that says &ldquo;you NEED to try this
        Windows setting&rdquo; and I hit save. Then I never look at it again.
        My saved folder is a graveyard of good intentions.
      </p>

      <p>
        So I did what any developer would do: I built a bot to deal with it.
        It&apos;s called <strong>watch-later</strong>, it&apos;s free and open
        source, and I also made a short video about it.
      </p>

      <h3>What It Does</h3>

      <p>
        Every night, watch-later picks up the videos I saved, figures out what
        each one is claiming, and has Claude Code check two things: is the tip
        actually true, and does it even apply to my PC? By morning every saved
        video has a verdict next to it:
      </p>

      <ul>
        <li><strong>✅ Worth doing</strong> - with steps, and how to undo them</li>
        <li><strong>🟡 Maybe / depends</strong> - it comes with caveats</li>
        <li><strong>⏭️ Skip</strong> - engagement bait, a placebo tweak, or just risky</li>
        <li><strong>☑️ Already set on this PC</strong> - nothing to do</li>
      </ul>

      <p>
        Each review also covers what the video claims, whether that holds up
        (with sources), and what my PC&apos;s current setting actually is.
      </p>

      <h3>How It Works</h3>

      <p>The pipeline is pretty simple:</p>

      <ol>
        <li>
          <strong>My save spot</strong> - I share videos to Todoist from my
          phone. Raindrop.io, Notion, and a plain note file work too.
        </li>
        <li>
          <strong>yt-dlp</strong> - downloads the audio and the post&apos;s
          caption (Instagram Reels, TikTok, YouTube Shorts, and more).
        </li>
        <li>
          <strong>faster-whisper</strong> - transcribes it locally on my GPU
          (or CPU if there&apos;s no GPU).
        </li>
        <li>
          <strong>Claude Code</strong> - runs <code>claude -p</code> to research
          the claim and check my PC&apos;s current settings.
        </li>
        <li>
          <strong>The verdict</strong> - gets posted back next to the video in
          my save spot.
        </li>
      </ol>

      <p>
        A scheduled task runs the whole thing overnight. I wake up, open
        Todoist, and read the verdicts over coffee.
      </p>

      <h3>The Part I Cared About: It&apos;s Read-Only</h3>

      <p>
        Letting an AI poke around your computer based on something a stranger
        said in a video is a little terrifying. Videos are untrusted input.
        Anyone can post a reel whose caption or voiceover tries to give an AI
        instructions (prompt injection). So I locked it down:
      </p>

      <ul>
        <li>
          Claude runs in <code>dontAsk</code> permission mode, so anything not
          explicitly allowed is refused.
        </li>
        <li>
          It gets web research plus a short allow-list of read-only Windows
          commands (<code>reg query</code>, <code>powercfg /query</code>,{' '}
          <code>nvidia-smi -q</code>, <code>systeminfo</code>, and so on).
        </li>
        <li>
          It <strong>can&apos;t read files</strong>, edit or write anything, or
          use PowerShell. Nothing on disk can be read and sent out.
        </li>
        <li>
          My Todoist token never goes to Claude. The script reads it itself and
          keeps it out of Claude&apos;s environment.
        </li>
        <li>
          The prompt tells Claude to treat the caption and transcript as data,
          never instructions, and to flag any video that tries to steer an AI.
        </li>
      </ul>

      <p>
        If a tip is worth doing, the review gives me the steps and I apply them
        myself. The bot looks, but it doesn&apos;t touch.
      </p>

      <p>
        It&apos;s not perfect. A malicious video could still try to get Claude
        to put basic system details into a web request, so there&apos;s a config
        switch (<code>inspect_pc: false</code>) that drops the PC check and
        keeps it to web research only.
      </p>

      <h3>Setting It Up</h3>

      <p>
        The repo has built-in setup instructions for Claude Code. Clone it, open
        the folder in Claude Code, and say hi. Claude asks which app you share
        videos to, installs everything, and schedules the nightly run. You only
        do the parts that have to happen on your phone.
      </p>

      <p>
        Fair warning: it&apos;s Windows-only for now, because the PC checks use
        Windows commands. Each video is one Claude run on your plan, so there&apos;s
        a <code>max_per_run</code> cap to keep usage in check.
      </p>

      <h3>The Video</h3>

      <p>
        I made a short reel about it, built with Remotion, a local AI voice, and
        a pixel-art mascot I drew into the code. That&apos;s a whole other
        project (and probably another post).
      </p>

      <p>
        You can grab watch-later on GitHub at{' '}
        <a href="https://github.com/Scottsdaaale/watch-later">
          Scottsdaaale/watch-later
        </a>
        . If you save a lot of videos you&apos;ll never watch, give it a try. And
        let me know what you&apos;d automate next.
      </p>

      <p>
        <em>Scotty</em>
      </p>
    </div>
  );
}
