export default function() {
    if(existsSync("/.gitignore")) {
        appendFileSync("/.gitignore", "junk/\ncache/");
    } else {
        writeFileSync("/.gitignore", "junk/\ncache/");
    }
}