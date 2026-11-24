export default function IBuiltABotThatReviewsMySavedReels() {
  return (
    <div>
      <p>
        I have a problem. I see a reel that says &ldquo;you NEED to try this
        Windows setting,&rdquo; and I hit save. Then I never look at it again.
        My saved folder is a graveyard of good intentions.
      </p>

      <p>
        So I did what any developer would do and built a bot to deal with it.
        It&apos;s called watch-later, it&apos;s free and open source, and I
        made a short video about it too. If you read my post on{' '}
        <a href="/blog/how-to-build-a-job-hunt-system-with-claude-code">
          building a job hunt system with Claude Code
        </a>
        , this is the same idea pointed at a different problem: let Claude do
        the tedious follow-up while I sleep.
      </p>

      <h3>What It Does</h3>

      <p>
        Every night, watch-later picks up the videos I saved, works out what
        each one is claiming, and has Claude Code check two things: is the tip
        actually true, and does it even apply to my PC? By morning every saved
        video has a verdict sitting next to it.
      </p>

      <p>
        The verdict is one of four things: <strong>Worth doing</strong>,{' '}
        <strong>Maybe / depends</strong>, <strong>Skip</strong>, or{' '}
        <strong>Already set on this PC</strong>. Skip covers the engagement
        bait, the placebo tweaks, and anything risky. Each review also says
        what the video claims, whether that holds up (with sources), and what
        my machine&apos;s current setting actually is. If a tip is worth doing,
        it gives me the exact steps and how to undo them.
      </p>

      <h3>How It Works</h3>

      <p>
        The pipeline is simple. I share a video from my phone to Todoist (it
        also works with Raindrop.io, Notion, or a plain note file). At night,{' '}
        <a
          href="https://github.com/yt-dlp/yt-dlp"
          target="_blank"
          rel="noopener noreferrer"
        >
          yt-dlp
        </a>{' '}
        downloads the audio and the post&apos;s caption, which covers
        Instagram Reels, TikTok, YouTube Shorts, and plenty more.{' '}
        <a
          href="https://github.com/SYSTRAN/faster-whisper"
          target="_blank"
          rel="noopener noreferrer"
        >
          faster-whisper
        </a>{' '}
        then transcribes it locally on my GPU, or the CPU if there isn&apos;t
        one.
      </p>

      <p>
        From there,{' '}
        <a
          href="https://docs.claude.com/en/docs/claude-code"
          target="_blank"
          rel="noopener noreferrer"
        >
          Claude Code
        </a>{' '}
        runs in headless mode with <code>claude -p</code>. It researches the
        claim on the web and checks my PC&apos;s current settings, then the
        verdict gets posted back as a comment on the task. A scheduled task
        runs the whole thing overnight, so I wake up, open Todoist, and read
        the results over coffee.
      </p>

      <h3>The Part I Cared About: Read-Only</h3>

      <p>
        Letting an AI poke around your computer based on something a stranger
        said in a video is a little terrifying. A reel&apos;s caption or
        voiceover can try to give an AI instructions, which is a textbook case
        of{' '}
        <a
          href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
          target="_blank"
          rel="noopener noreferrer"
        >
          prompt injection
        </a>
        . So I treat every video as untrusted input and lock the review step
        down hard.
      </p>

      <p>
        Claude runs in <code>dontAsk</code> permission mode, so anything not
        explicitly allowed is simply refused. It gets web research and a short
        allow-list of read-only Windows commands like <code>reg query</code>,{' '}
        <code>powercfg /query</code>, and <code>nvidia-smi -q</code>. It{' '}
        <strong>can&apos;t read files</strong>, edit anything, or use
        PowerShell, so nothing on disk can be read and sent out. My Todoist
        token never reaches Claude either; the script reads it from{' '}
        <code>.env</code> and keeps it out of Claude&apos;s environment. The
        prompt also tells Claude to treat the caption and transcript as data,
        never instructions, and to flag any video that tries to steer an AI.
      </p>

      <p>
        It&apos;s not bulletproof. A malicious video could still try to get
        Claude to put basic system details into a web request, so there&apos;s a
        config switch, <code>inspect_pc: false</code>, that drops the PC check
        and keeps reviews to web research only. If a tip is worth doing, I
        apply it myself. The bot looks, but it doesn&apos;t touch.
      </p>

      <h3>Setting It Up</h3>

      <p>
        The repo ships with setup instructions written for Claude Code. Clone
        it, open the folder in Claude Code, and say hi. Claude asks which app
        you share videos to, installs everything, and schedules the nightly
        run, so you only do the parts that have to happen on your phone.
      </p>

      <p>
        Two honest caveats. It&apos;s Windows-only for now, because the PC
        checks use Windows commands. And every video is one Claude run on your
        plan, so there&apos;s a <code>max_per_run</code> cap to keep usage in
        check.
      </p>

      <h3>The Video</h3>

      <p>
        I also turned this into a short reel, built with{' '}
        <a
          href="https://www.remotion.dev/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Remotion
        </a>
        , a local AI voice, and a pixel-art mascot that lives in the code.
        That&apos;s a whole other project, and probably another post.
      </p>

      <p>
        You can grab watch-later on{' '}
        <a
          href="https://github.com/Scottsdaaale/watch-later"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        . If you save a lot of videos you&apos;ll never watch, give it a try,
        and tell me what you&apos;d automate next. You can find me in the{' '}
        <a href="/#contact">contact section</a>.
      </p>
    </div>
  );
}
