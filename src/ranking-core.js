export function getBiggestPrizeCatches(catches, ranking) {
    const bestByPlayer = new Map();
    for (const fish of catches) {
        const best = bestByPlayer.get(fish.zekken);
        const length = Number(fish.length);
        if (!best || length > Number(best.length) ||
            (length === Number(best.length) && Number(fish.weight || 0) > Number(best.weight || 0))) {
            bestByPlayer.set(fish.zekken, fish);
        }
    }

    // Insert in tournament order so equal weights and unweighed groups keep that order.
    const groups = new Map();
    for (const player of ranking) {
        const fish = bestByPlayer.get(player.zekken);
        if (!fish) continue;
        const length = Number(fish.length);
        if (!groups.has(length)) groups.set(length, []);
        groups.get(length).push(fish);
    }

    const winners = [];
    for (const length of [...groups.keys()].sort((a, b) => b - a)) {
        const group = groups.get(length);
        if (group.every(fish => Number(fish.weight) > 0)) {
            group.sort((a, b) => b.weight - a.weight);
        }
        winners.push(...group);
        if (winners.length >= 3) break;
    }
    return winners.slice(0, 3);
}

export function sortRankingRows(rows, ruleType, sort1, sort2, sort3) {
    return rows.sort((a, b) => {
        if (a[ruleType] !== b[ruleType]) return b[ruleType] - a[ruleType];
        if (sort1 && a[sort1] !== b[sort1]) return b[sort1] - a[sort1];
        if (sort2 && a[sort2] !== b[sort2]) return b[sort2] - a[sort2];
        if (sort3 && a[sort3] !== b[sort3]) return b[sort3] - a[sort3];
        return 0;
    });
}

export function getTotalCountPrizeRankings(rows, limit = 3) {
    return [...(rows || [])]
        .sort((a, b) => {
            if (b.total_count === a.total_count) {
                if (b.max_len === a.max_len) {
                    return b.total_weight - a.total_weight;
                }
                return b.max_len - a.max_len;
            }
            return b.total_count - a.total_count;
        })
        .slice(0, limit);
}
