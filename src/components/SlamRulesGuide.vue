<template>
  <section class="slam-guide" aria-labelledby="slam-guide-title">
    <h2 id="slam-guide-title">How to use the slam table</h2>
    <p>
      Start with <strong>B371</strong> for the attack roll, defenses, and knockdowns. Once a slam hits,
      use the table to look up the base crushing damage each participant deals to the other.
    </p>
    <ol class="guide-steps">
      <li>
        <strong>Work out the impact speed.</strong> Use the yards the attacker moved this turn. For a
        head-on slam, add the yards the target moved toward the attacker on the target’s last turn.
      </li>
      <li>
        <strong>Look up each participant’s damage.</strong> Enter the attacker’s maximum HP and read
        the row for that speed. Then enter the target’s maximum HP and use the same speed to find
        the damage the target deals back. Follow B371 for bonuses and for speeds beyond the table.
      </li>
      <li>
        <strong>Roll and compare.</strong> Compare the two damage rolls to see who needs a DX roll
        to stay upright or falls automatically. B371 gives the thresholds.
      </li>
    </ol>
    <p class="guide-example">
      <strong>Example.</strong> A 10 HP attacker moves 6 yards into a stationary 20 HP target.
      At speed 6, the attacker deals <strong>1d-1</strong> and the target deals <strong>1d</strong>
      back, before any modifiers.
    </p>
    <p class="guide-cutoffs">
      Use B371’s cutoff values when HP × speed is exactly 25 (1d-3) or 50 (1d-2).
    </p>

    <p class="reference-wiki">
      <a href="https://gurps.fandom.com/wiki/Slam">Slam on the GURPS Wiki</a>
    </p>

    <details v-for="book in referenceBooks" :key="book.id" class="reference-book">
      <summary :id="book.id">
        <h3>{{ book.heading }}</h3>
      </summary>
      <p>
        {{ book.prefix }} references use the printed page numbers in
        <cite><a :href="book.url">{{ book.title }}</a></cite>.
      </p>
      <ul class="rule-references" role="list">
        <li v-for="reference in book.references" :key="reference.topic">
          <h4><span class="reference-page">{{ reference.page }}</span> {{ reference.topic }}</h4>
          <p>{{ reference.context }}</p>
        </li>
      </ul>
    </details>
  </section>
</template>

<script setup lang="ts">
const basicSetReferences = [
  {
    page: 'B60',
    topic: 'Injury Tolerance (Diffuse)',
    context: 'Most foes cannot slam or grapple a diffuse target. The GM decides which foes can.'
  },
  {
    page: 'B88',
    topic: 'Spines',
    context: 'A foe who slams someone with Spines is hit automatically and takes the spines’ maximum damage.'
  },
  {
    page: 'B89',
    topic: 'Super Jump',
    context: 'Use maximum jumping Move for the speed of a slam made by leaping at a foe.'
  },
  {
    page: 'B124',
    topic: 'Berserk',
    context: 'A berserk fighter closing with a nearby foe uses a Move and Attack or ends their move with a slam if they can.'
  },
  {
    page: 'B182',
    topic: 'Brawling',
    context: 'See the skill’s damage bonus for trained attacks. B371 explains when it applies to a slam.'
  },
  {
    page: 'B196',
    topic: 'Flying Leap',
    context: 'When a Flying Leap ends in a slam or collision, derive the impact speed from the jump using the Super Jump rules.'
  },
  {
    page: 'B222',
    topic: 'Sports',
    context: 'The GM may allow Sports (Rugby) to hit with a slam or Sports (Bullfighting) to parry a beast’s running head butt.'
  },
  {
    page: 'B223',
    topic: 'Sumo Wrestling',
    context: 'Use this skill to hit with a slam. Training can improve damage, and its two-handed parry can defend against slams.'
  },
  {
    page: 'B287',
    topic: 'Shields equipment table',
    context: 'Look up a shield’s Defense Bonus and durability for shield rushes. The equipment notes flag the buckler restriction.'
  },
  {
    page: 'B353',
    topic: 'Lifting and Moving Things',
    context: 'Covers knocking over an obstacle with a running collision and points to B371 for a resisting opponent.'
  },
  {
    page: 'B366',
    topic: 'Move and Attack',
    context: 'Slams are exempt from the usual melee skill penalty and effective skill cap for this maneuver.'
  },
  {
    page: 'B366',
    topic: 'Wait and Stop Thrust',
    context: 'A readied thrusting weapon can intercept an approaching foe who tries to slam you.'
  },
  {
    page: 'B368',
    topic: 'Moving Through Other Characters',
    context: 'You can try to slam through an opponent who is blocking your path.'
  },
  {
    page: 'B371–372',
    topic: 'Slam and variants',
    context: 'The core rules also cover slams with mounts or vehicles, flying tackles, pounces, and shield rushes.'
  },
  {
    page: 'B376',
    topic: 'Parrying Heavy Weapons',
    context: 'Use the slammer’s full ST as the effective weapon weight when checking whether a parrying weapon breaks.'
  },
  {
    page: 'B389',
    topic: 'Hitting the Wrong Target',
    context: 'B371 points here if the attacker might hit someone else after the target dodges.'
  },
  {
    page: 'B391',
    topic: 'Entering a Foe’s Hex',
    context: 'Explains when you can enter an occupied hex and when continuing through it calls for a slam or an evade.'
  },
  {
    page: 'B392',
    topic: 'Shields in Close Combat',
    context: 'The close-combat penalty for carrying a shield does not apply to the initial slam when you enter the foe’s hex.'
  },
  {
    page: 'B392',
    topic: 'Slam and Overrun',
    context: 'A figure covering at least two hexes treats moving through a smaller figure as a slam.'
  },
  {
    page: 'B404',
    topic: 'Trampling',
    context: 'If you knock someone down with a slam and keep moving over them, resolve trampling damage.'
  },
  {
    page: 'B406',
    topic: 'Special Melee Weapon Rules (Shields)',
    context: 'The shield section points to the shield-rush rules and excludes bucklers from that maneuver.'
  },
  {
    page: 'B417',
    topic: 'Melee Etiquette',
    context: 'Cinematic advice suggests that a vastly stronger foe might slam a hero to keep the fight going.'
  },
  {
    page: 'B430–432',
    topic: 'Collisions and Falls',
    context: 'Look here for impacts with obstacles, collision angles, and overrun damage in special cases.'
  },
  {
    page: 'B458',
    topic: 'Large Boar',
    context: 'The boar’s description gives an example of an animal using a slam to knock its target down.'
  },
  {
    page: 'B461',
    topic: 'Animals in Combat',
    context: 'Most animals open with a grapple or slam and follow up in close combat.'
  },
  {
    page: 'B470',
    topic: 'Basic Vehicle Combat (Collisions)',
    context: 'Vehicle ramming uses slam attack and defense rules. The operator rolls against the vehicle’s control skill.'
  },
  {
    page: 'B557',
    topic: 'Unarmed Critical Miss Table',
    context: 'Use this table when an unarmed slam attack critically misses.'
  },
  {
    page: 'B575',
    topic: 'All-Out Attack with Slams',
    context: 'The Revised addendum explains which All-Out Attack options allow a slam at full Move and how Double works.'
  },
  {
    page: 'B583',
    topic: 'Index',
    context: 'The Slam entry points to the main rule on B371 and the multi-hex figure rule on B392.'
  }
]

const martialArtsReferences = [
  {
    page: 'MA40',
    topic: 'Stuntman',
    context: 'The GM may let a cinematic stuntman use Breaking Blow when slamming bodily into a door or window.'
  },
  {
    page: 'MA49',
    topic: 'Extra Hit Points',
    context: 'Under the cinematic option, extra HP above ST that represents toughness is left out of slam damage calculations.'
  },
  {
    page: 'MA52',
    topic: 'Teamwork',
    context: 'A character with this perk can brace an ally in formation and contribute a share of their HP when the ally resists a slam.'
  },
  {
    page: 'MA53',
    topic: 'Disadvantages',
    context: 'Overweight, Fat, and Very Fat can help sumo wrestlers resist knockback from slams and shoves.'
  },
  {
    page: 'MA55',
    topic: 'Brawling',
    context: 'Brawling can stand in for DX on the attack roll for a slam. It also gives a default for Drop Kick.'
  },
  {
    page: 'MA59',
    topic: 'Sports',
    context: 'Sports (Rugby) is an example of a skill the GM can allow for a slam. This option gives Sports rolls a penalty in combat.'
  },
  {
    page: 'MA59',
    topic: 'Sumo Wrestling',
    context: 'The skill also suits other styles that use a mix of slams, shoves, and sweeps to unbalance a foe.'
  },
  {
    page: 'MA61',
    topic: 'Wrestling',
    context: 'A fighter can use Sumo Wrestling for the slam and Wrestling for a follow-up pin. Wrestling cannot replace DX for an ordinary slam.'
  },
  {
    page: 'MA70',
    topic: 'Drop Kick',
    context: 'This Move and Attack technique uses slam damage with its own bonuses and rules for falling and defending.'
  },
  {
    page: 'MA81',
    topic: 'Trip',
    context: 'Trip is a parry option against a two-legged foe’s slam. The attacker’s effective weight limits when it works.'
  },
  {
    page: 'MA90',
    topic: 'Designing Offensive Techniques',
    context: 'Brawling and Sumo Wrestling can base custom techniques on a slam and inherit its special movement and attack rules.'
  },
  {
    page: 'MA98',
    topic: 'Slams as All-Out Attacks',
    context: 'Explains which All-Out Attack options allow full Move and how to combine a melee attack and a slam with Double. See also B575.'
  },
  {
    page: 'MA98–99',
    topic: 'Change Posture and Sitting',
    context: 'You can lower your posture during some slam maneuvers. The posture rules prohibit slams while sitting.'
  },
  {
    page: 'MA102',
    topic: 'Weapon Readiness',
    context: 'A slam normally leaves the readiness of the defender’s weapon as it was.'
  },
  {
    page: 'MA106',
    topic: 'Parrying a Charge',
    context: 'Covers parrying a slam, pounce, or flying tackle with a ready melee weapon as the attacker enters close combat.'
  },
  {
    page: 'MA107',
    topic: 'Move and Attack',
    context: 'A thrusting Move and Attack can use the slam dice for base damage when they would be better. This section also covers Deceptive Attack with a slam.'
  },
  {
    page: 'MA112',
    topic: 'Shoves with Weapons',
    context: 'A long weapon can shove two foes at once. The shove rules refer to Slams with Long Weapons for which weapons and targets are eligible.'
  },
  {
    page: 'MA112',
    topic: 'Slams with Long Weapons',
    context: 'This shield-rush variant adds the weapon’s highest Reach to slam damage. The weapon takes the return damage. Includes an option for two targets.'
  },
  {
    page: 'MA115–116',
    topic: 'Extra Legs and No Manipulators',
    context: 'Four or more legs allow pounces. Creatures with No Manipulators can still make ordinary slams, while flying tackles require a free arm.'
  },
  {
    page: 'MA125',
    topic: 'Riposte',
    context: 'Parrying a slam can set up a Riposte that penalizes the slammer’s Dodge against the counterattack.'
  },
  {
    page: 'MA126',
    topic: 'Faster Combat',
    context: 'Record full-Move slam damage in advance to speed up play.'
  },
  {
    page: 'MA129',
    topic: 'Flying Leap',
    context: 'The lightened-body option extends jump distance while using normal jumping distance to calculate slam damage.'
  },
  {
    page: 'MA181',
    topic: 'Longsword Fighting',
    context: 'The style description includes slams among the close-combat tactics used by armored fighters.'
  },
  {
    page: 'MA198',
    topic: 'Sumo',
    context: 'Modern sumo is an example of a style that combines slams with shoves and throws.'
  },
  {
    page: 'MA256',
    topic: 'Index',
    context: 'The Slams entry points to All-Out Attacks on MA98 and long-weapon slams on MA112.'
  }
]

const referenceBooks = [
  {
    id: 'basic-set-references',
    heading: 'Basic Set references',
    prefix: 'B',
    title: 'GURPS Basic Set, Fourth Edition Revised',
    url: 'https://www.sjgames.com/gurps/books/basic/',
    references: basicSetReferences
  },
  {
    id: 'martial-arts-references',
    heading: 'Martial Arts references',
    prefix: 'MA',
    title: 'GURPS Martial Arts',
    url: 'https://www.sjgames.com/gurps/books/MartialArts/',
    references: martialArtsReferences
  }
]
</script>

<style scoped>
.slam-guide {
  max-inline-size: 58rem;
  margin: 2rem auto 3rem;
  padding-block-start: 1.5rem;
  border-block-start: 1px solid #d9d7ce;
  text-align: start;
  line-height: 1.55;
}

.slam-guide h2,
.slam-guide h3,
.slam-guide p {
  margin: 0;
}

.slam-guide h2 + p {
  margin-block-start: 0.5rem;
}

.guide-steps {
  margin-block: 0.75rem 1rem;
  padding-inline-start: 1.5rem;
}

.guide-steps li + li {
  margin-block-start: 0.5rem;
}

.guide-example {
  padding: 0.75rem 1rem;
  border-inline-start: 3px solid #b6ad91;
  background: #f2f0e6;
}

.guide-example + .guide-cutoffs {
  margin-block-start: 0.75rem;
}

.slam-guide .reference-wiki {
  margin-block-start: 1.25rem;
}

.reference-book {
  margin-block-start: 0.75rem;
}

.reference-book summary {
  padding: 0.625rem 0.875rem;
  border: 1px solid #d9d7ce;
  border-radius: 0.375rem;
  background: #f2f0e6;
  cursor: pointer;
}

.reference-book summary:focus-visible {
  outline: 2px solid #2c3e50;
  outline-offset: 2px;
}

.reference-book h3 {
  display: inline;
  font-size: 1.125rem;
}

.reference-book > p {
  margin-block-start: 0.75rem;
}

.rule-references {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  gap: 0.75rem 1rem;
  margin-block: 1rem 0;
  padding: 0;
  list-style: none;
}

.rule-references li {
  padding: 0.75rem 0.875rem;
  border: 1px solid #d9d7ce;
  border-radius: 0.375rem;
}

.rule-references h4 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
  line-height: 1.35;
}

.reference-page {
  display: inline-block;
  margin-inline-end: 0.35rem;
  color: #4b5c6e;
  font-variant-numeric: tabular-nums;
}
</style>
