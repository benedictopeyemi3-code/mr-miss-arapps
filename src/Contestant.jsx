import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "./supabase"
import { FaCrown } from "react-icons/fa";
import { GiCrenelCrown } from "react-icons/gi";

let anonymousSessionPromise;

const ContestantNav = () => {
    return (
        <div className="navigation">
            <h3>ARAPSS MR & MISS</h3>

            <ul>
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Event Details</a>
            </ul>

            <Link to="/"><button>Back</button> </Link>
        </div>
    )
}

// const Category = () => {
//     return (
//         <div className="category-class">
//             <h3>Vote By Category</h3>
//             <div className="category-btn">
//                 <button><FaCrown /></button>
//                 <button><GiCrenelCrown /></button>
//             </div>
//         </div>
//     )
// }

const Category = ({ selectedCategory, onSelectCategory }) => {
    return (
        <div className="category-class">
            <h3>Vote By Category</h3>
            <div className="category-btn">
                <button
                    type="button"
                    aria-label="Show male contestants"
                    aria-pressed={selectedCategory === "Male"}
                    onClick={() => onSelectCategory("Male")}
                >
                    <FaCrown />
                </button>

                <button
                    type="button"
                    aria-label="Show female contestants"
                    aria-pressed={selectedCategory === "Female"}
                    onClick={() => onSelectCategory("Female")}
                >
                    <GiCrenelCrown />
                </button>
            </div>
        </div>
    );
};

async function ensureAnonymousSession() {
    const {
        data: { session },
        error,
    } = await supabase.auth.getSession();

    if (error) throw error;
    if (session) return;

    if (!anonymousSessionPromise) {
        anonymousSessionPromise = supabase.auth
            .signInAnonymously()
            .then(({data, error: signInError}) => {
        if(signInError) throw signInError; 
                if(!data.session) throw new Error("Could not start a voter session.");
    })
      .finally(() => {
        anonymousSessionPromise = null;
    });
}

await anonymousSessionPromise;
}
const VoterVoteDetails = () => {
    const [vote, setVote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    useEffect(() => {
        let cancelled = false;

        async function fetchVoterVote() {
            try {
                await ensureAnonymousSession();

                const {
                    data: { user },
                    error: userError,
                } = await supabase.auth.getUser();

                if (userError) throw userError;
                if (!user) throw new Error("No voter session was found.");

                const { data, error: voteError } = await supabase
                    .from("votes")
                    .select("voter_id, contestant_id, created_at")
                    .eq("voter_id", user.id)
                    .maybeSingle();

                if (voteError) throw voteError;

                if (!cancelled) setVote(data);
            } catch (error) {
                if (!cancelled) {
                    setErrorMessage(error.message || "Could not load voter details.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchVoterVote();

        return () => {
            cancelled = true;
        };
    }, []);
    if (loading) return <p>Loading vote details...</p>;
    if (errorMessage) return <p role="alert">{errorMessage}</p>;
    if (!vote) return <p>No vote has been recorded for this account yet.</p>;
    return (
        <section className="vote-details">
            <h2>Your vote details</h2>
            {/* <p>Voter ID: {vote.voter_id}</p> */}
            {/* <p>Contestant ID: {vote.contestant_id}</p> */}
            <p>Submitted: {new Date(vote.created_at).toLocaleString()}</p>
        </section>
    );
}


// const ContestantList = () => {
//     const [contestants, setContestants] = useState([]);
//     const [votedFor, setVotedFor] = useState(null);
//     const [hasVoted, setHasVoted] = useState(false);
//     const [votingFor, setVotingFor] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [message, setMessage] = useState("");

//     useEffect(() => {
//         let cancelled = false;

//         async function fetchContestants() {
//             try {
//                 await ensureAnonymousSession();

//                 const {
//                     data: { user },
//                     error: userError,
//                 } = await supabase.auth.getUser();

//                 if (userError) throw userError;
//                 if (!user) throw new Error("No voter session was found.");

//                 const [contestantResult, voteResult] = await Promise.all([
//                     supabase
//                         .from("contestants")
//                         .select("id, name, image_url, votes_count")
//                         .order("name"),
//                     supabase
//                         .from("votes")
//                         .select("contestant_id")
//                         .eq("voter_id", user.id)
//                         .maybeSingle(),
//                 ]);

//                 if (contestantResult.error) throw contestantResult.error;
//                 if (voteResult.error) throw voteResult.error;

//                 if (!cancelled) {
//                     setContestants(contestantResult.data ?? []);
//                     setVotedFor(voteResult.data?.contestant_id ?? null);
//                     setHasVoted(Boolean(voteResult.data));
//                 }
//             } catch (error) {
//                 if (!cancelled) {
//                     setMessage(error.message || "Could not load contestants.");
//                 }
//             } finally {
//                 if (!cancelled) setLoading(false);
//             }
//         }

//         fetchContestants();

//         return () => {
//             cancelled = true;
//         };
//     }, []);

//     async function handleVote(contestantId) {
//         if (hasVoted || votingFor) return;

//         setVotingFor(contestantId);
//         setMessage("");

//         try {
//             const { error } = await supabase.rpc("cast_vote", {
//                 p_contestant_id: contestantId,
//             });

//             if (error) {
//                 if (error.code === "23505") {
//                     setHasVoted(true);
//                     setMessage("A vote has already been recorded for this account.");
//                     return;
//                 }
//                 throw error;
//             }

//             setVotedFor(contestantId);
//             setHasVoted(true);
//             setContestants((current) =>
//                 current.map((contestant) =>
//                     contestant.id === contestantId
//                         ? {
//                               ...contestant,
//                               votes_count: (contestant.votes_count ?? 0) + 1,
//                           }
//                         : contestant,
//                 ),
//             );
//         } catch (error) {
//             setMessage(error.message || "Could not submit your vote.");
//         } finally {
//             setVotingFor(null);
//         }
//     }

//     if (loading) return <p>Loading contestants...</p>;
//     if (contestants.length === 0 && !message) {
//         return <p>No contestants have been added yet.</p>;
//     }

//     return (
//         <section className="contestant-list">
//             {message && <p role="alert">{message}</p>}

//             {contestants.map((contestant) => (
//                 <article className="contestant-card" key={contestant.id}>
//                     {contestant.image_url && (
//                         <img src={contestant.image_url} alt={contestant.name} />
//                     )}

//                     <h3>{contestant.name}</h3>
//                     <p>Votes: {contestant.votes_count ?? 0}</p>

//                     <button
//                         type="button"
//                         onClick={() => handleVote(contestant.id)}
//                         disabled={hasVoted || Boolean(votingFor)}
//                     >
//                         {votingFor === contestant.id
//                             ? "Submitting..."
//                             : votedFor === contestant.id
//                               ? "Voted"
//                               : hasVoted
//                                 ? "Already voted"
//                                 : "Vote"}
//                     </button>
//             <VoterVoteDetails ></VoterVoteDetails>

//                 </article>
//             ))}
//         </section>
//     );
// };





const ContestantList = ({ selectedCategory }) => {
    const [contestants, setContestants] = useState([]);
    const [votedFor, setVotedFor] = useState(null);
    const [hasVoted, setHasVoted] = useState(false);
    const [votingFor, setVotingFor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const filteredContestants = selectedCategory
        ? contestants.filter(
              (contestant) =>
                  String(contestant.category ?? "").trim().toLowerCase() ===
                  selectedCategory.toLowerCase(),
          )
        : contestants;

    useEffect(() => {
        let cancelled = false;

        async function fetchContestants() {
            try {
                await ensureAnonymousSession();

                const {
                    data: { user },
                    error: userError,
                } = await supabase.auth.getUser();

                if (userError) throw userError;
                if (!user) throw new Error("No voter session was found.");

                const [contestantResult, voteResult] = await Promise.all([
                    supabase
                        .from("contestants")
                        .select("id, name, image_url, votes_count, category")
                        .order("name"),
                    supabase
                        .from("votes")
                        .select("contestant_id")
                        .eq("voter_id", user.id)
                        .maybeSingle(),
                ]);

                if (contestantResult.error) throw contestantResult.error;
                if (voteResult.error) throw voteResult.error;

                if (!cancelled) {
                    setContestants(contestantResult.data ?? []);
                    setVotedFor(voteResult.data?.contestant_id ?? null);
                    setHasVoted(Boolean(voteResult.data));
                }
            } catch (error) {
                if (!cancelled) {
                    setMessage(error.message || "Could not load contestants.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchContestants();

        return () => {
            cancelled = true;
        };
    }, []);

    async function handleVote(contestantId) {
        if (hasVoted || votingFor) return;

        setVotingFor(contestantId);
        setMessage("");

        try {
            const { error } = await supabase.rpc("cast_vote", {
                p_contestant_id: contestantId,
            });

            if (error) {
                if (error.code === "23505") {
                    setHasVoted(true);
                    setMessage("A vote has already been recorded for this account.");
                    return;
                }
                throw error;
            }

            setVotedFor(contestantId);
            setHasVoted(true);
            setContestants((current) =>
                current.map((contestant) =>
                    contestant.id === contestantId
                        ? {
                              ...contestant,
                              votes_count: (contestant.votes_count ?? 0) + 1,
                          }
                        : contestant,
                ),
            );
        } catch (error) {
            setMessage(error.message || "Could not submit your vote.");
        } finally {
            setVotingFor(null);
        }
    }

    if (loading) return <p>Loading contestants...</p>;

    if (contestants.length === 0 && !message) {
        return <p>No contestants have been added yet.</p>;
    }

    return (
        <section className="contestant-list">
            {message && <p role="alert">{message}</p>}

            {selectedCategory && filteredContestants.length === 0 && (
                <p>No {selectedCategory.toLowerCase()} contestants found.</p>
            )}

            {filteredContestants.map((contestant) => (
                <article className="contestant-card" key={contestant.id}>
                    {contestant.image_url && (
                        <img src={contestant.image_url} alt={contestant.name} />
                    )}

                    <h3>{contestant.name}</h3>
                    {/* <p>Votes: {contestant.votes_count ?? 0}</p> */}

                    <button
                        type="button"
                        onClick={() => handleVote(contestant.id)}
                        disabled={hasVoted || Boolean(votingFor)}
                    >
                        {votingFor === contestant.id
                            ? "Submitting..."
                            : votedFor === contestant.id
                              ? "Voted"
                              : hasVoted
                                ? "Already voted"
                                : "Vote"}
                    </button>

                    {/* <VoterVoteDetails /> */}
                </article>
            ))}
        </section>
    );
};
// const Contestant = () => {
//     return (
//         <div className="general-contestant">
//             <ContestantNav />
//             <Category />
            
//             <ContestantList />
//         </div>
//     )
// }

const Contestant = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);

    return (
        <div className="general-contestant">
            <ContestantNav />
            <Category
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
            />
            <ContestantList selectedCategory={selectedCategory} />
        </div>
    );
};

export default Contestant