import { PostPhoto } from '@/components/post-photo';

export default function IPutMyCatOnBothOfMyTvs() {
  return (
    <div>
      <p>
        My cat&apos;s name is Miso. He hides in the Christmas tree, sits in any cardboard box he finds, and flops over belly-up when he wants attention. There&apos;s also a second Miso, who is made of pixels, lives on my TVs, and does all the same things.
      </p>

      <p>
        I didn&apos;t plan this. I was rebuilding the home screen on my two TVs, and one square of it had room for a little mascot. Then he needed somewhere to sleep. Then he needed a kitchen.
      </p>

      <PostPhoto name="miso-tree" width={1920} height={1080} alt="Pixel art living room with a fireplace and a Christmas tree, and a pair of green eyes glowing inside the tree">
        He&apos;s in the tree. The decorations go up and come down by themselves every year.
      </PostPhoto>

      <h3>What He Does All Day</h3>

      <p>
        He walks around, naps, eats, watches birds out the window, and gets the zoomies in the evening. The light in his house follows the real sunrise, sunset, and weather. If it&apos;s snowing outside, it&apos;s snowing outside his window too.
      </p>

      <p>
        I based his habits on the real cat, and <a href="https://docs.claude.com/en/docs/claude-code" target="_blank" rel="noopener noreferrer">Claude Code</a> helped me redraw him from photos until he looked right. That&apos;s why pixel Miso goes under the bed and pushes a lost sock out.
      </p>

      <p>
        You can pet him, feed him, chase a laser with him, or take him fishing. When the front door camera sees somebody, he goes to look.
      </p>

      <h3>Two TVs, One Cat</h3>

      <p>
        The first version had a problem. Each TV kept its own Miso, so I could feed him in the living room and he&apos;d still be hungry in the office. That&apos;s two cats, and I have one.
      </p>

      <p>
        So I moved everything about him that matters onto a small server I run at home: when he last ate, how many fish he has, and which rooms are open. Both TVs and my phone read and write the same cat.
      </p>

      <p>
        That still left the question of where he is right now. I could have had the server send his position constantly, but there&apos;s an easier way. Time is cut into four-minute slots, and everything he does in a slot comes from dice rolls based on the date and the slot number. Both TVs roll the same dice, so they get the same cat doing the same trick, and they never have to talk to each other about it.
      </p>

      <p>
        If the server goes down, he carries on with his day. Feeding him gets saved up and sent when the server is back.
      </p>

      <h3>The Rule About Fish</h3>

      <p>
        Fish are his money. They buy toys, hats, and new rooms. The office costs 100, the kitchen 150, the bedroom 200, and the porch 250.
      </p>

      <p>
        The obvious idea was to pay me fish for finishing to-dos, and I decided against it early. <strong>Fish only come from spending time with him.</strong> You get some for visiting, petting, feeding, and playing, plus a daily gift. There&apos;s a limit of 50 a day so it can&apos;t turn into a chore, with a bonus on snow days and holidays.
      </p>

      <p>
        I didn&apos;t want my cat to turn into another app that nags me.
      </p>

      <h3>I Threw Out the First House</h3>

      <p>
        The first house had six small rooms on the screen at once, like a dollhouse. You bought furniture and placed it in fixed spots. I built the whole thing in a day and put it on both TVs.
      </p>

      <p>
        He was tiny. The entire point of the project was the cat, and you could barely see him.
      </p>

      <p>
        The next day I started over. Now one room fills the screen, the camera follows him, and the rooms unlock one after another. They come fully furnished, so fish go toward toys, hats, and the next room instead. I refunded the fish I&apos;d already spent on furniture, which felt important even though I was refunding myself.
      </p>

      <PostPhoto name="miso-porch" width={1920} height={1080} alt="Pixel art porch with a cat on a shelf watching a squirrel through snowy windows">
        The porch. The squirrel outside is his nemesis.
      </PostPhoto>

      <p>
        Throwing out a day of work is much easier when a day is all it took. That&apos;s been the biggest change for me in building things with AI. I can try an idea at full size, find out it&apos;s wrong, and have a better one running the next day.
      </p>

      <h3>Make One of Your Own Pet</h3>

      <p>
        You don&apos;t need two TVs or a server for this. If I were starting over, I&apos;d go in this order:
      </p>

      <ul>
        <li><strong>Take photos.</strong> Get the front, both sides, and the way your pet sits. At this size, the markings do most of the work of making it look like your pet.</li>
        <li><strong>Get one good drawing.</strong> I used <a href="https://claude.com/claude-code" target="_blank" rel="noopener noreferrer">Claude Code</a>. Ask for a small pixel art version drawn in code, compare it to your photos, and keep correcting it. This takes the most patience.</li>
        <li><strong>Write down what your pet really does.</strong> Miso hides in the tree and sits in boxes, so pixel Miso does too. Turn each habit into one short animation.</li>
        <li><strong>Build one room as a web page.</strong> A web page runs on a phone, a computer, and anything else with a browser, so you only make it once.</li>
        <li><strong>Add one thing to do.</strong> Petting is enough. A heart floats up and it already feels like a game.</li>
        <li><strong>Share the save last.</strong> That&apos;s when you need a server, so your pet is the same one on every screen.</li>
      </ul>

      <p>
        Stop after any of those steps and you still have a pixel version of your pet, which is the good part.
      </p>

      <h3>Was It Worth It?</h3>

      <p>
        He pays no bills and automates nothing. He&apos;s a cat. I&apos;d build him again.
      </p>

      <p>
        If you want to build something for yourself, I&apos;d start with something you&apos;d be happy to look at every day. If you&apos;ve got a pixel pet of your own, tell me about it in the <a href="#contact">contact section</a>.
      </p>
    </div>
  );
}
