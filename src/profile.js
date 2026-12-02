function createProfile(name, role, bio) {
  return { name, role, bio };
}

function formatProfile(profile) {
  return [
    `名前: ${profile.name}`,
    `役割: ${profile.role}`,
    `自己紹介: ${profile.bio}`,
  ].join("\n");
}

const profile = createProfile(
  "中薗圭汰",
  "ハンズオン参加者",
  "githubの使い方を練習しています。仕組みを理解できるよう頑張ります。"
);

console.log(formatProfile(profile));

module.exports = { createProfile, formatProfile };
