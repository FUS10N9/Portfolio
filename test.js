const data = await fetch("https://spotify-status.snehasish.xyz/users/31r6jryeedlfcu6dpjfipw6qbcre/recents").then((r) => r.json());

const name = "dhruv";

function helloWorld() {
    console.log(`hello ${name}`);
    console.log(data);
}

helloWorld();