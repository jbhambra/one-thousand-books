import BookSharpIcon from '@mui/icons-material/BookSharp';
import { orange } from '@mui/material/colors';
import Typography from '@mui/material/Typography';

export default function Home() {

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <span><BookSharpIcon sx={{ color: orange[500], fontSize: 20}} /> One Thousand Books</span>

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
              <Typography variant="h3">What 5 books should we read next this week? This week's theme is Halloween</Typography>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Next recommendation are as follows:

          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            Spooky Halloween
          </a>
        </div>
      </main>
    </div>
  );
}
