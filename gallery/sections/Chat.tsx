import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import {
  AskOption, AskOther, Card, CardRow, ChatPill, CodeBlock, Comment, CommentEdit, CommentSettled, commentText, CommentTools, CommentWhen, CommentWho, composerArea, ComposerFoot, ComposerFrame,
  ComposerSpacer, ComposerText, Face, FileButton, FoldHead, FootChip, GLYPH, LiveDot, Mention, MoreButton, PickHead, PickHint, PickId, PickLabel, PickList, PickRow, PickTitle, ReplyField,
  ResolveButton, RoundButton, Shimmer, StateIcon, StepBusy, StepLine, StepName, StepState, StepWhat, ThreadCard, ThreadFoot, Thumb, toast,
} from "../../src";
import { Column, Line, Section } from "../frame";

export function Chat() {
  const [reply, setReply] = useState(""), [edit, setEdit] = useState("Keep the column's name, please"), [text, setText] = useState(""), [pick, setPick] = useState(0), [open, setOpen] = useState(true);
  return (
    <>
      <Section title="Composer">
        <Column width={520}>
          <div {...stylex.props(s.over)}>
            <ComposerFrame inline>
              <PickList>
                <PickHead>Issues</PickHead>
                <PickRow on issue><StateIcon state="running" /><PickId>LUI-1</PickId><PickTitle>An issue's title</PickTitle></PickRow>
                <PickHead>Commands</PickHead>
                <PickRow on={false}><PickLabel>/compact</PickLabel><PickHint>Shorten the conversation, keep a summary</PickHint></PickRow>
                <PickRow on={false}><PickLabel only>src/Picks.tsx</PickLabel></PickRow>
              </PickList>
              <ComposerText><textarea rows={1} placeholder="Reply…" aria-label="Reply" {...stylex.props(composerArea.area)} /></ComposerText>
              <ComposerFoot>
                <FileButton title="Attach a file" onFiles={() => {}}>{GLYPH.plus}</FileButton>
                <FootChip kind="shrinks">{GLYPH.folder}<span>projects/luic</span></FootChip>
                <ComposerSpacer />
                <FootChip kind="model">Model</FootChip>
                <RoundButton kind="ghost" title="Dictate" icon={GLYPH.mic} />
                <RoundButton kind="send" title="Send" icon={GLYPH.send} />
              </ComposerFoot>
            </ComposerFrame>
          </div>
          <ComposerFrame inline live><ComposerText>Listening</ComposerText></ComposerFrame>
        </Column>
        <Line name="files"><Thumb name="notes.txt" kind="TXT" reading={false} onRemove={() => {}} /><Thumb name="reading.txt" kind="TXT" reading onRemove={() => {}} /></Line>
        <Line name="chat"><ChatPill dot={<LiveDot state="working" />} title="A chat you left" onOpen={() => {}} onDismiss={() => {}} /></Line>
        <Column><ReplyField value={reply} onChange={setReply} onSend={() => setReply("")} /></Column>
      </Section>
      <Section title="Thread">
        <Column width={440}>
          <ThreadCard white>
            <Comment by="You" mine>
              <CommentWho>You<CommentWhen>12:34, edited</CommentWhen><CommentTools><MoreButton onClick={() => {}} /><ResolveButton resolved={false} onClick={() => toast("Resolved")} /></CommentTools></CommentWho>
              <div {...stylex.props(commentText.text)}><Mention>@sam</Mention> keep the column's name</div>
            </Comment>
            <Comment by="Sam" divided>
              <CommentWho>Sam<CommentWhen>12:35</CommentWhen><CommentSettled>Resolved</CommentSettled></CommentWho>
              <div {...stylex.props(commentText.text)}>The column keeps its name.</div>
            </Comment>
            <Comment by="You" mine divided>
              <CommentWho>You<CommentWhen>12:36</CommentWhen></CommentWho>
              <CommentEdit value={edit} onChange={setEdit} onSave={() => {}} onCancel={() => {}} focus={false} />
            </Comment>
            <ThreadFoot value={text} onChange={setText} onSend={() => setText("")} onResolve={() => toast("Resolved")} />
          </ThreadCard>
          <Card flush><CardRow>A row of a card</CardRow><CardRow divided onClick={() => toast("Opened")}>One that opens something</CardRow></Card>
        </Column>
        <Line name="face"><Face name="You" accent /><Face name="Sam" /></Line>
      </Section>
      <Section title="Steps">
        <Column width={440}>
          <span><FoldHead open={open} onClick={() => setOpen(!open)}>Ran 3 commands</FoldHead></span>
          {open && <>
            <StepLine><StepName>Read</StepName><StepWhat>src/Fold.tsx</StepWhat></StepLine>
            <StepState error><StepLine><StepName>Bash</StepName><StepWhat>pnpm test</StepWhat></StepLine></StepState>
            <StepBusy><StepName>Edit</StepName><StepWhat>src/Dock.tsx</StepWhat></StepBusy>
            <StepLine><StepName peek>Search</StepName><StepWhat>a step inside another</StepWhat></StepLine>
          </>}
          <FoldHead open={false} wide>As wide as the column</FoldHead>
          <Shimmer>Reading tokens.stylex.ts</Shimmer>
          <CodeBlock code={"pnpm check\npnpm build"} />
        </Column>
      </Section>
      <Section title="Questions">
        <Column>
          {[["Keep both", "The two stay side by side"], ["Drop the old one", ""]].map(([label, about], i) => <AskOption key={label} on={pick === i} label={label} description={about || undefined} onClick={() => setPick(i)} />)}
          <AskOther placeholder="Something else…" aria-label="Something else" />
        </Column>
      </Section>
    </>
  );
}

const s = stylex.create({ over: { paddingTop: 180 } });
